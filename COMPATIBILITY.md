# Compatibility

The modules require native custom elements, Shadow DOM and ES modules. Pearl Fold uses native disclosure. Seal Selector also requires form-associated custom elements with `ElementInternals` to submit, reset and propagate disabled state. Serve over HTTP and load on the client; older webviews and server evaluation are not substitutes for a supported browser.

| Surface | What is exercised |
| --- | --- |
| Desktop Chromium | Native keyboard input, Pearl animation timeline, radio state, timer lifecycle |
| Mobile Chromium emulation | 390 px layout, true touchscreen dispatch and reduced motion |
| Packaging | Maintainer commands on Node 22+, CI Node 24; consumers need no runtime libraries |
| Other engines or assistive technologies | No blanket certification. Verify named fieldset, radio navigation, form submission and screen-reader operation in the specific browser you support |

For unsupported form internals, use a native radio group in the embedding rather than claiming the custom element will submit. See [Accessibility](docs/ACCESSIBILITY.md) and [Troubleshooting](docs/TROUBLESHOOTING.md).
