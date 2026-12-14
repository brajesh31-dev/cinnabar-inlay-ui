# Cinnabar Inlay UI

![An original hexagonal mother-of-pearl rosette on carved red lacquer](assets/lacquer-inlay.svg)

A browser-native UI collection modeled on lacquerware and mother-of-pearl inlay. Use Pearl Fold for disclosure, Seal Selector for a single form choice, or Tea Timer for a short in-page countdown.

[Live gallery](https://brajesh31-dev.github.io/cinnabar-inlay-ui/) · [Architecture](docs/ARCHITECTURE.md) · [Release checklist](RELEASE.md)

## Contents

- [Try the gallery](#try-the-gallery)
- [Use Pearl Fold](#use-pearl-fold)
- [Use Seal Selector](#use-seal-selector)
- [Use Tea Timer](#use-tea-timer)
- [Motion and accessibility](#motion-and-accessibility)
- [Install from GitHub Packages](#install-from-github-packages)
- [Check the project](#check-the-project)

## Try the gallery

Serve the root as static files; no build step or installation is needed for the demos.

```sh
python3 -m http.server 8000
```

Open the root gallery in a browser, or open [Pearl Fold's standalone route](./pearl-fold/). The gallery and demo run without network dependencies beyond their static source files.

## Use Pearl Fold

```html
<script type="module" src="./pearl-fold/pearl-fold.js"></script>
<inlay-pearl-fold open>
  <span slot="label">Project options</span>
  <p>Place supporting information or interactive content here.</p>
</inlay-pearl-fold>
```

The Boolean `open` property and attribute reflect the panel state. A native user toggle emits the bubbling, composed `inlay-toggle` event with `event.detail.open`. Programmatic property or attribute updates change state without emitting that custom event.

## Use Seal Selector

```html
<script type="module" src="./seal-selector/seal-selector.js"></script>
<form>
  <inlay-seal-selector name="density" value="comfortable">
    <span slot="label">Display density</span>
  </inlay-seal-selector>
</form>
```

A native radio group emits a bubbling, composed `inlay-change` with `event.detail.value` for user selection. Its form-associated host contributes the current value to `FormData`, honors disabled state and restores the initial value on form reset. Set `options` to a non-empty array of objects with distinct string `value`s, string `label`s and optional string `description`s to replace the sample choices. Its standalone demo is in [seal-selector/](./seal-selector/).

## Use Tea Timer

```html
<script type="module" src="./tea-timer/tea-timer.js"></script>
<inlay-tea-timer duration="180"></inlay-tea-timer>
```

The duration is in whole seconds (1–900). Calling `start()`, `pause()` or `reset()` matches the buttons. The `state` property is `ready`, `running`, `paused`, or `done`; `remaining` is in milliseconds. State transitions from start, pause, reset and natural completion emit bubbling, composed `inlay-timer` with `event.detail.state`. Setting a duration resets without a custom event. Removing a running element pauses the timer so it holds no background callback. The timer is not a background alarm and does not notify outside the page. Try the [standalone demo](./tea-timer/).

## Motion and accessibility

The native `details` and `summary` handle expanded state, keyboard focus, touch, and content visibility. Use a short text label, and put interactive descendants in the body, not the label slot. The decorative SVG and status lettering are hidden from assistive technology. Normal motion has a latch twist, staggered sliding panels and a delayed shell reveal. Reduced motion shows the result directly. There is no animation loop.

## Install from GitHub Packages

Configure the `@brajesh31-dev` scope for GitHub Packages and authenticate in your package manager before installing. Select the control you use:

| Control | Install command |
| --- | --- |
| Pearl Fold | `npm install @brajesh31-dev/cinnabar-inlay-ui-pearl-fold` |
| Seal Selector | `npm install @brajesh31-dev/cinnabar-inlay-ui-seal-selector` |
| Tea Timer | `npm install @brajesh31-dev/cinnabar-inlay-ui-tea-timer` |
| All three | `npm install @brajesh31-dev/cinnabar-inlay-ui` |

Import the installed browser module on the client. If you need the same three instruments but a single import only, the final row registers all of them. The native form-associated Seal Selector requires browser support for `ElementInternals`. When integrating into a server-rendered app, import during client hydration.

## Check the project

```sh
npm test
npm run test:packages
CHROME_PATH=/path/to/chromium npm run test:browser
```

The gallery and standalone route are both checked. Local checks do not prove release or registry state. Check the exact version on the distribution channel you use.

Further reading: [architecture](./docs/ARCHITECTURE.md) and [accessibility and interaction](./docs/ACCESSIBILITY.md).

Original code and vector artwork. [MIT](./LICENSE). See [project notice](./NOTICE.md).
