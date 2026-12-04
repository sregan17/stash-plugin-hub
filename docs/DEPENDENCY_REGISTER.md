# Dependency register

Status: candidates only. No new runtime dependency is approved until exact version, commit, hash, licence, transitive graph and vulnerability status are recorded.

| Dependency | Role | Status | Licence | Pin/hash | Security/maintenance | Exit strategy |
|---|---|---|---|---|---|---|
| Stash plugin/UI/GraphQL API | Host platform | Required | AGPL-3.0 | Pin tested Stash releases and schema hash | UI API is experimental | Compatibility adapter and version gate |
| Python 3 | External worker runtime | Existing requirement | PSF | Target version unknown | Runtime not yet captured | Package worker binary or documented container runtime |
| OpenCV | Existing Face To Cover detection | Existing, unaudited | Apache-2.0 | Unknown | Native binaries/model behaviour need audit | Replace detector behind interface |
| NumPy | Existing image processing | Existing, unaudited | BSD-3-Clause | Unknown | Native package/SBOM required | Isolate behind vision worker |
| FFmpeg/FFprobe | Media probe/remux/encode | Candidate required | Mixed LGPL/GPL by build | Image/package digest unknown | Build flags determine licence and codecs | Capability adapter; user-supplied binary |
| SQLite | Journals/cache | Candidate | Public domain | Runtime source dependent | Corruption/recovery/migration tests required | Export/migrate to JSONL or alternative DB |
| xxHash implementation | Exact hashing/cache keys | Candidate | BSD-2-Clause | Unselected | Verify package and transitive graph | stdlib SHA-256 fallback |
| Perceptual hash implementation | Image/video similarity | Candidate | Unselected | Unselected | Accuracy/model risk | Internal interface supports replacement |
| Facial attribute model/runtime | Allowed visible attributes | Candidate | Unselected | Unselected | Model/data licence, bias, prohibited outputs, native dependencies | Disable module; replace model without schema change |
| React/Stash UI libraries | UI | Provided by host | Upstream licences | Bound to tested Stash | React 18 in Stash v0.32.0 | Use official PluginApi libraries only |

Development tooling candidates are listed in `OPEN_SOURCE_AUDIT.md` and will be promoted here only after selection. Lockfiles, hashes, SBOM and notices are required before release.