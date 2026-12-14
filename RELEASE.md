# Release checks

1. Verify the exact main commit locally and on GitHub: isolated browser controls, offline packs, GitHub Pages, CodeQL, dependency queue, secrets and malware.
2. Confirm the tested revision is live at version.json in the GitHub Pages deployment and genuinely resolve open issues or PRs.
3. Use the verified Release workflow to publish the versioned GitHub tag, four package archives, source ZIP and checksums. Do not reuse a tag.
4. Execute the scoped GitHub Packages workflow for that verified tag. Confirm authenticated installation for all four package names. Public npm is owner-managed and independent.
