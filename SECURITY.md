# Security policy

## Supported versions

Only versions explicitly listed as supported in `docs/TARGET_ENVIRONMENT.md` after testing receive security fixes. No version is currently declared production-supported under the V6 roadmap.

## Reporting

Report suspected vulnerabilities privately through GitHub's security reporting feature when enabled. Do not include API keys, credentials, private media, logs containing secrets, or exploitable details in public issues.

## Release blockers

Unresolved critical vulnerabilities, exposed secrets, unverified destructive operations, missing dependency/licence provenance, or failure of path and rollback safety block release.

## Security principles

Official APIs first, least privilege, local processing, input/path validation, symlink safety, secret redaction, pinned dependencies/actions, SBOM, integrity hashes, bounded external requests, and recoverable mutations.