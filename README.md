# Cinnabar Inlay UI

A browser-native UI collection modeled on lacquerware and mother-of-pearl inlay. **Pearl Fold is the only implemented control at this stage.** Remaining instruments are documented as design studies, not advertised as installable APIs.

- [Try the gallery](#try-the-gallery)
- [Use Pearl Fold](#use-pearl-fold)
- [Motion and accessibility](#motion-and-accessibility)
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

## Motion and accessibility

The native `details` and `summary` handle expanded state, keyboard focus, touch, and content visibility. Use a short text label, and put interactive descendants in the body, not the label slot. The decorative SVG and status lettering are hidden from assistive technology. Normal motion has a latch twist, staggered sliding panels and a delayed shell reveal. Reduced motion shows the result directly. There is no animation loop.

## Check the project

```sh
npm test
CHROME_PATH=/path/to/chromium npm run test:browser
```

The gallery and standalone route are both checked. Screens, packages, and CDN distribution have not been hosted for this prototype.

Original code and vector artwork. [MIT](./LICENSE). See [project notice](./NOTICE.md).
