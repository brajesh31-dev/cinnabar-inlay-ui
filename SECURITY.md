# Security

If you find a vulnerability, use [private reporting in this repository](https://github.com/brajesh31-dev/cinnabar-inlay-ui/security/advisories/new), not a public issue. Include the release or commit, affected entry point, and a description of its impact without submitting real credentials or user data.

The components run in the browser, make no external network requests, and use static component templates. In an integration, sanitize untrusted application content before placing it into any slots; the components do not define your application’s input policy. The timer is not a trusted server-side scheduler or a background alarm.

The release review includes dependency checks, automated code and secret scanning, and a malware scan. A passing check is evidence for the tested source, not a promise about future versions.
