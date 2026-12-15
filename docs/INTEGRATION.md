# Install and integrate

## Direct browser modules

Serve the source over HTTP, not `file:`. Keep relative URLs when hosting from a repository subpath. A leaf self-host page loads just its own module:

```html
<script type="module" src="./pearl-fold/pearl-fold.js"></script>
<inlay-pearl-fold>
  <span slot="label">Extra details</span>
  <p>Supporting information stays in the disclosure body.</p>
</inlay-pearl-fold>
```

## Pinned distribution

Use the [v1.0.0 release](https://github.com/brajesh31-dev/cinnabar-inlay-ui/releases/tag/v1.0.0) to download a pinned source ZIP or package archive. Compare its SHA-256 against the manifest before unpacking. For GitHub Packages map `@brajesh31-dev:registry=https://npm.pkg.github.com` in the consuming project's config, then authenticate through a supported GitHub credential path. Never commit a token.

```sh
npm install @brajesh31-dev/cinnabar-inlay-ui@1.0.0
```

Standalone package names end in `-pearl-fold`, `-seal-selector`, and `-tea-timer`. Pin the same version as needed. The umbrella also exports named subpaths such as `@brajesh31-dev/cinnabar-inlay-ui/seal-selector` when you want to register only one control. Avoid two different implementations of the same tag in the same page. Use no public npm instructions unless that channel is independently verified.

## Host one named form choice

Use a nonempty name on Seal Selector and define an initial valid value. On submit, prevent navigation in a demonstration and read the named value with `FormData`. Reset the containing form, rather than rebuilding the element, to restore its initial selection. Use browser-native disabled state and do not substitute CSS dimming for an actual disabled control. The [preference tray](../examples/preference-tray/index.html) demonstrates all three paths.

## Server rendering and removal

Load definitions after hydration on the client. Let the browser own native disclosure and radio focus states, and use composed events to observe committed changes without copying every CSS transition. Removing a running Tea Timer stops background callbacks and leaves it paused; do not depend on the component after you unmount it. See [API](API.md) and [Compatibility](../COMPATIBILITY.md).
