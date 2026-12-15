# Dependency policy

Cinnabar Inlay has no runtime package dependencies. Keep Node and Chromium verification separate from production modules. Future dependencies require a use case that can't be met by the platform controls and a review of install size, browser scope, licenses, and package independence.

Review Dependabot PRs and native alerts independently. Pin and review third-party actions and minimize write permissions. Run CodeQL, the redacted history secret scan and malware scan at the exact candidate SHA, and review GitHub's corresponding native alert dashboards. Don't treat a green dependency check as proof that there are no alerts, or publish to test a workflow.

Test the standalone modules and four offline registry shapes after tooling updates. For sensitive findings use [Security](../SECURITY.md); for source/marker and package comparison read [Release](../RELEASE.md).
