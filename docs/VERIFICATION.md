# Verification

Node 22+ is declared; CI uses Node 24 and Chromium. None of these tools is a library runtime dependency.

```sh
npm test
npm run test:packages
GITHUB_SHA="$(git rev-parse HEAD)" npm run build
CHROME_PATH=/path/to/chromium INLAY_SITE=dist npm run test:browser
```

| Gate | Evidence |
| --- | --- |
| Repository | Contracts and local doc links; all three leaf pages and umbrella exports |
| Browser | Real keyboard, touch and reduced-motion paths; Pearl phases, Seal reset/disabled serialization, timer actions/disconnect |
| Host | Preference tray submission, reset, disabled-state omission, and no external submission |
| Package | Three independent registrations and umbrella, each installed offline; compare original release artifacts separately |
| Pages | Exact source marker and representative live file bytes, including nested route, API and integration example |
| Security and queue | Exact workflow jobs, native alert panels, issue and PR state, branches with unique work preserved |

A green workflow alone does not prove a package or link is reachable. Reduced-motion browser emulation does not certify a screen reader or a physical device. Use [Accessibility](ACCESSIBILITY.md), [Compatibility](../COMPATIBILITY.md) and [Release](../RELEASE.md) to report actual coverage.
