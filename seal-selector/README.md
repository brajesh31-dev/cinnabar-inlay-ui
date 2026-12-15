# Seal Selector

A named, form-associated single-choice plaque group.

## Try it

Open the [standalone demo](https://brajesh31-dev.github.io/cinnabar-inlay-ui/seal-selector/). Tab to the selected option and use arrow keys. In a form, read the selected value with FormData. Use a native reset and disabled fieldset to verify the original value returns and disabled controls are omitted.

## Embed

Copy the single module beside your page, then serve it over HTTP:

~~~html
<script type="module" src="./seal-selector.js"></script>
<inlay-seal-selector></inlay-seal-selector>
~~~

For a bundler import `@brajesh31-dev/cinnabar-inlay-ui-seal-selector@1.0.0` from an authenticated GitHub Packages scope, or use the umbrella subpath `/seal-selector`. See [installation](https://github.com/brajesh31-dev/cinnabar-inlay-ui/blob/main/docs/INTEGRATION.md) for registry setup and offline archive checks.

## State

Supply a name, initial value, and nonempty unique options with string labels. Native changes emit `inlay-change` with `detail.value`. Requires `ElementInternals` for form behavior. See the [complete API](https://github.com/brajesh31-dev/cinnabar-inlay-ui/blob/main/docs/API.md) for properties and custom events. Original code and artwork by Brajesh Kumar; keep the [MIT license](LICENSE) with redistributed copies.
