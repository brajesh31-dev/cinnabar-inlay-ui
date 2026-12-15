# Release checks

1. Verify the exact main commit locally and on GitHub: isolated browser controls, offline packs, GitHub Pages, CodeQL, dependency queue, secrets and malware.
2. Confirm the tested revision is live at version.json in the GitHub Pages deployment and genuinely resolve open issues or PRs.
3. Use the verified Release workflow to publish the versioned GitHub tag, four package archives, source ZIP and checksums. Do not reuse a tag.
4. Execute the scoped GitHub Packages workflow for that verified tag. Confirm authenticated installation for all four package names. Public npm is owner-managed and independent.


## Verify the existing stable channels without changing them

The v1.0.0 GitHub Release includes four package tarballs, a source ZIP and `SHA256SUMS`. Download the original files, verify the manifest and GitHub artifact digests, and keep the original SHA unmodified. Its scoped registry workflow is a different piece of evidence from Pages or a local `npm pack`.

For maintenance, require exact Pages build/browser, CodeQL, secret, malware and independent native alert evidence; no republishing or new tag is implied. Recheck that issue/PR queues are genuinely resolved and preserve unique work before requiring main only. A future authorized release must verify tag, package scope, installability and artifact integrity independently. Public npm is owner-managed. See [Verification](docs/VERIFICATION.md).
