# Pearl Fold

A native disclosure surrounded by a lacquer latch, layered door travel and a delayed shell reveal.

## Try it

Open the [standalone demo](https://brajesh31-dev.github.io/cinnabar-inlay-ui/pearl-fold/). Tab to the summary and use Enter or Space. With reduced motion the body should open immediately. Put label text in the label slot and other interactive elements only in the body.

## Embed

Copy the single module beside your page, then serve it over HTTP:

~~~html
<script type="module" src="./pearl-fold.js"></script>
<inlay-pearl-fold></inlay-pearl-fold>
~~~

For a bundler import `@brajesh31-dev/cinnabar-inlay-ui-pearl-fold@1.0.0` from an authenticated GitHub Packages scope, or use the umbrella subpath `/pearl-fold`. See [installation](https://github.com/brajesh31-dev/cinnabar-inlay-ui/blob/main/docs/INTEGRATION.md) for registry setup and offline archive checks.

## State

`open` reflects the native state. A user toggle emits `inlay-toggle` with `detail.open`, while assigning the property or attribute is silent. See the [complete API](https://github.com/brajesh31-dev/cinnabar-inlay-ui/blob/main/docs/API.md) for properties and custom events. Original code and artwork by Brajesh Kumar; keep the [MIT license](LICENSE) with redistributed copies.
