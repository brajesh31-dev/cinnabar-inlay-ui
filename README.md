# Cinnabar Inlay UI

![Original hexagonal mother-of-pearl rosette set into carved red lacquer](assets/lacquer-inlay.svg)

**Three browser-native controls with the polish of carved lacquer and inlaid shell.** Pearl Fold stages a latch and delayed rosette reveal around native disclosure. Seal Selector is a real single-choice form control. Tea Timer tracks a short interval on the page, with text that remains useful without the moving lamp or ring.

[![Live gallery](https://img.shields.io/badge/GitHub%20Pages-live%20gallery-822c35)](https://brajesh31-dev.github.io/cinnabar-inlay-ui/) [![GitHub release](https://img.shields.io/github/v/release/brajesh31-dev/cinnabar-inlay-ui)](https://github.com/brajesh31-dev/cinnabar-inlay-ui/releases) [![MIT](https://img.shields.io/badge/license-MIT-e7bd91)](LICENSE)

## Contents

- [🪷 Try the gallery](#try-the-gallery)
- [🧰 Choose a control](#choose-a-control)
- [🧩 Integrate it](#integrate-it)
- [🕯️ Motion and accessibility](#motion-and-accessibility)
- [📦 Install and verify](#install-and-verify)
- [License and support](#license-and-support)

## Try the gallery

Open the [live gallery](https://brajesh31-dev.github.io/cinnabar-inlay-ui/) or serve the checkout at http://localhost:8000/:

```sh
python3 -m http.server 8000
```

No framework or build is needed for the source demos. The [quickstart](QUICKSTART.md) gives a small exercise for each instrument. For a real browser integration, open the [local preference tray example](examples/preference-tray/index.html) and submit a seal choice, reset it, or test disabled-fieldset behavior. It doesn't transmit or persist values.

## Choose a control

| Control | Use it for | Native behavior | Standalone |
| --- | --- | --- | --- |
| Pearl Fold | Reveal supporting content or secondary controls | `details` and `summary`; named disclosure, keyboard and tap | [Pearl Fold](pearl-fold/index.html) |
| Seal Selector | Choose exactly one option for a form | Radio inputs and `ElementInternals`; reset and disabled state | [Seal Selector](seal-selector/index.html) |
| Tea Timer | Track a short, visible session on the current page | Start, pause, resume, reset; text and polite lifecycle messages | [Tea Timer](tea-timer/index.html) |

## Integrate it

Load a local leaf module when only one element is needed:

```html
<script type="module" src="./seal-selector/seal-selector.js"></script>
<form>
  <inlay-seal-selector name="density" value="comfortable">
    <span slot="label">Display density</span>
  </inlay-seal-selector>
</form>
```

A host can read `new FormData(form).get('density')` on submit. The disabled control is omitted; a native form reset restores its initial value. A programmatic assignment should update the view without creating a synthetic user choice. See the [API](docs/API.md), [integration guide](docs/INTEGRATION.md), and the complete [preference tray](examples/preference-tray/index.html).

## Motion and accessibility

The lacquer and shell layers decorate real controls; they don't replace semantic state. Pearl Fold's latch engages first, with staggered leaf travel and shell reveal after. Seal Selector's checked state comes from native radios. The timer computes remaining time from a monotonic deadline, not from a visual frame or a ring position. Reduced motion skips nonessential transitions without removing countdown time or meaningful updates. Read [Choreography](docs/CHOREOGRAPHY.md), [Architecture](docs/ARCHITECTURE.md), and [Accessibility](docs/ACCESSIBILITY.md).

## Install and verify

| Channel | Use |
| --- | --- |
| Live Pages | Explore the current build and read its `version.json` marker |
| GitHub Release v1.0.0 | Download a source ZIP or one of four tarballs, then compare `SHA256SUMS` |
| GitHub Packages | Install the pinned umbrella or an independent leaf through the authorized scope |
| Local archive | Pack and install offline into a disposable project to test exact registrations |

Check [Installation](docs/INTEGRATION.md) for scoped packages and local module examples. No public npm release is asserted. For contributors, `npm test` validates local contracts and docs, `npm run test:packages` exercises offline installs, and the [verification guide](docs/VERIFICATION.md) covers chromium, live bytes and security evidence. Runtime distribution has no package dependencies.

## License and support

Original art and code by [Brajesh Kumar](AUTHORS.md), under [MIT](LICENSE); see [NOTICE](NOTICE.md). The [docs index](docs/README.md) also links [Privacy](PRIVACY.md), [Limitations](DISCLAIMER.md), [Code of Conduct](CODE_OF_CONDUCT.md), [Contribution](CONTRIBUTING.md) and [Support](SUPPORT.md). Use [Security](SECURITY.md) for private vulnerability reports.
