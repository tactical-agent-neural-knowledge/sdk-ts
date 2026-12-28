# Neurons · scripts

refreshed 2026-12-28 · 8905dabc3a21

- `scripts/sync-contracts.sh <sha>` is the only script in the repo and the only sanctioned way to change `src/contracts/tank/`; run it as `pnpm sync-contracts <sha>`.
- It shallow-clones `CONTRACTS_REPO` (default `tactical-agent-neural-knowledge/contracts`) at the given sha into a temp dir and fails unless `gen/ts/src/tank` exists there.
- On success it deletes `src/contracts/tank`, copies the generated tree in, and writes the sha to `src/contracts/VERSION`.
- It then writes one flat shim per vendored package at `src/contracts/<pkg>.ts` (`export * from "./tank/<pkg>/v1/<pkg>_pb.js"`), so `@…/sdk/contracts/<pkg>` resolves without the generated path; the namespaced `src/contracts/index.ts` barrel is hand-maintained and is not rewritten.
- A sha from before the generated output moved fails fast with "run 'make gen' in contracts first" and leaves the vendored tree untouched.
- The script needs network access to GitHub, so it cannot run in the sandbox used for a neural refresh; the vendored tree is changed only in a real sync pull request.
- A new vendored package needs a line in the hand-kept `src/contracts/index.ts` barrel as well as a flat shim; the script does not add the barrel line.

## Verified
- Not run in this refresh: it clones from GitHub, and a sync is a change to `src/contracts/tank`, which is a separate pull request.
