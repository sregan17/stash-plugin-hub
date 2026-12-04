from __future__ import annotations

import json
import os
import shutil
import sys
import threading
import time
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

PLUGIN_DIR = Path(__file__).resolve().parent
STATE_DIR = PLUGIN_DIR / "face_to_cover_state"
STATE_DIR.mkdir(parents=True, exist_ok=True)
UNDO_FILE = STATE_DIR / "last_run_undo.json"
RESUME_FILE = STATE_DIR / "resume.json"
VALID_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}
_lock = threading.Lock()


def emit(message: str) -> None:
    print(json.dumps({"output": message}), flush=True)


def log(message: str) -> None:
    print(message, file=sys.stderr, flush=True)


def read_input() -> dict:
    try:
        raw = sys.stdin.read()
        return json.loads(raw) if raw.strip() else {}
    except Exception:
        return {}


def graphql(payload: dict, query: str, variables: dict | None = None) -> dict:
    conn = payload.get("server_connection") or {}
    scheme = conn.get("Scheme") or "http"
    port = int(conn.get("Port") or 9999)
    url = f"{scheme}://127.0.0.1:{port}/graphql"
    body = json.dumps({"query": query, "variables": variables or {}}).encode("utf-8")
    headers = {"Content-Type": "application/json"}
    cookie = conn.get("SessionCookie") or {}
    if cookie.get("Name") and cookie.get("Value"):
        headers["Cookie"] = f"{cookie['Name']}={cookie['Value']}"
    request = urllib.request.Request(url, data=body, headers=headers, method="POST")
    with urllib.request.urlopen(request, timeout=60) as response:
        result = json.loads(response.read().decode("utf-8"))
    if result.get("errors"):
        raise RuntimeError("; ".join(str(x.get("message", x)) for x in result["errors"]))
    return result.get("data") or {}


def stash_roots(payload: dict) -> list[Path]:
    data = graphql(payload, "query{configuration{general{stashes{path}}}}")
    entries = (((data.get("configuration") or {}).get("general") or {}).get("stashes") or [])
    roots = []
    for entry in entries:
        path = Path(str(entry.get("path") or "")).expanduser()
        if path.is_dir():
            roots.append(path)
    return roots


def load_cv2():
    try:
        import cv2
        import numpy as np
        return cv2, np
    except Exception as exc:
        raise RuntimeError("Face To Cover requires OpenCV and NumPy in the Stash Python environment: " + str(exc))


def candidates(folder: Path, include_existing: bool) -> list[Path]:
    cover = folder / "cover.jpg"
    found = []
    try:
        for path in folder.iterdir():
            if not path.is_file() or path.suffix.lower() not in VALID_EXTENSIONS or path.stat().st_size <= 0:
                continue
            if path.name.lower() == "cover.jpg":
                if include_existing:
                    found.insert(0, path)
                continue
            if path.stem.lower() == folder.name.lower() or path.stem.lower().startswith(folder.name.lower() + "_"):
                continue
            found.append(path)
    except OSError:
        return []
    tail = sorted(found[1:] if found and found[0] == cover else found, key=lambda p: (p.stat().st_size, p.name.lower()))
    return ([cover] + tail) if found and found[0] == cover else tail


def has_face(path: Path, acceptance: int, cv2, np) -> bool:
    try:
        image = cv2.imdecode(np.fromfile(str(path), dtype=np.uint8), cv2.IMREAD_COLOR)
        if image is None:
            return False
        height, width = image.shape[:2]
        if max(height, width) > 1200:
            scale = 1200 / max(height, width)
            image = cv2.resize(image, (int(width * scale), int(height * scale)), interpolation=cv2.INTER_AREA)
        gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
        cascade = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_default.xml")
        neighbours = 1 + round(max(0, min(100, acceptance)) / 100 * 11)
        faces = cascade.detectMultiScale(gray, scaleFactor=1.12, minNeighbors=neighbours, minSize=(24, 24))
        return len(faces) > 0
    except Exception:
        return False


def backup_path(folder: Path, cover: Path) -> Path:
    candidate = folder / f"{folder.name}{cover.suffix.lower()}"
    number = 2
    while candidate.exists():
        candidate = folder / f"{folder.name}_{number:03d}{cover.suffix.lower()}"
        number += 1
    return candidate


def process_folder(folder: Path, acceptance: int, include_existing: bool, dry_run: bool, cv2, np):
    cover = folder / "cover.jpg"
    if cover.exists() and not include_existing:
        return "existing", None
    images = candidates(folder, include_existing)
    if not images:
        return "empty", None
    chosen = next((path for path in images if has_face(path, acceptance, cv2, np)), None)
    if chosen is None:
        return "no_face", None
    if chosen.resolve() == cover.resolve():
        return "valid_cover", None
    action = {"folder": str(folder), "cover": str(cover), "chosen_original": str(chosen), "previous_cover_backup": ""}
    if dry_run:
        return "preview", action
    if cover.exists():
        backup = backup_path(folder, cover)
        shutil.move(str(cover), str(backup))
        action["previous_cover_backup"] = str(backup)
    try:
        shutil.move(str(chosen), str(cover))
    except Exception:
        backup_text = action["previous_cover_backup"]
        if backup_text and Path(backup_text).exists() and not cover.exists():
            shutil.move(backup_text, str(cover))
        raise
    return "changed", action


def save_json(path: Path, value) -> None:
    temp = path.with_suffix(path.suffix + ".tmp")
    temp.write_text(json.dumps(value, indent=2), encoding="utf-8")
    os.replace(temp, path)


def run_cover(payload: dict, args: dict) -> None:
    cv2, np = load_cv2()
    acceptance = max(0, min(100, int(args.get("acceptance", 85))))
    workers = max(1, min(32, int(args.get("threads", 8))))
    include_existing = bool(args.get("include_existing", False))
    dry_run = bool(args.get("dry_run", True))
    roots = stash_roots(payload)
    if not roots:
        raise RuntimeError("No accessible Stash library roots were found.")
    folders = []
    for root in roots:
        folders.extend(folder for folder in [root, *root.rglob("*")] if folder.is_dir() and candidates(folder, include_existing))
    folders = sorted(set(folders), key=lambda p: str(p).lower())
    save_json(RESUME_FILE, {"pending": [str(x) for x in folders], "acceptance": acceptance, "include_existing": include_existing, "dry_run": dry_run})
    counts = {"changed": 0, "preview": 0, "existing": 0, "valid_cover": 0, "no_face": 0, "empty": 0, "failed": 0}
    actions = []
    completed = 0
    log(f"Face To Cover started: {len(folders)} folders, {workers} threads, acceptance {acceptance}%, dry run {dry_run}")
    with ThreadPoolExecutor(max_workers=workers) as pool:
        futures = {pool.submit(process_folder, folder, acceptance, include_existing, dry_run, cv2, np): folder for folder in folders}
        for future in as_completed(futures):
            folder = futures[future]
            try:
                state, action = future.result()
            except Exception as exc:
                state, action = "failed", None
                log(f"ERROR | {folder} | {exc}")
            counts[state] = counts.get(state, 0) + 1
            if action:
                actions.append(action)
            completed += 1
            if completed % 10 == 0 or completed == len(folders):
                log(f"PROGRESS: {completed}/{len(folders)}")
                with _lock:
                    save_json(RESUME_FILE, {"pending": [str(x) for x in folders[completed:]], "completed": completed, "actions": actions})
    if not dry_run and actions:
        save_json(UNDO_FILE, {"actions": actions, "created": int(time.time())})
    RESUME_FILE.unlink(missing_ok=True)
    emit("Face To Cover complete. " + ", ".join(f"{key}: {value}" for key, value in counts.items()))


def undo() -> None:
    if not UNDO_FILE.is_file():
        emit("Nothing to undo.")
        return
    data = json.loads(UNDO_FILE.read_text(encoding="utf-8"))
    restored = failed = 0
    for action in reversed(data.get("actions") or []):
        try:
            cover = Path(action["cover"])
            original = Path(action["chosen_original"])
            backup_text = action.get("previous_cover_backup") or ""
            backup = Path(backup_text) if backup_text else None
            original.parent.mkdir(parents=True, exist_ok=True)
            if cover.exists() and not original.exists():
                shutil.move(str(cover), str(original))
            if backup and backup.exists():
                shutil.move(str(backup), str(cover))
            restored += 1
        except Exception as exc:
            failed += 1
            log(f"UNDO ERROR | {action.get('folder')} | {exc}")
    if failed == 0:
        UNDO_FILE.unlink(missing_ok=True)
    emit(f"Face To Cover undo complete. Restored: {restored}; failed: {failed}.")


def main() -> None:
    payload = read_input()
    args = payload.get("args") or {}
    mode = str(args.get("mode") or "preview")
    if mode == "undo":
        undo()
    elif mode == "apply":
        args["dry_run"] = False
        run_cover(payload, args)
    else:
        args["dry_run"] = True
        run_cover(payload, args)


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        log("Face To Cover failed: " + str(exc))
        emit("Face To Cover failed: " + str(exc))
        raise
