# Tea Timer

A short in-page countdown with text, a ring and a warm lamp.

## Try it

Open the [standalone demo](https://brajesh31-dev.github.io/cinnabar-inlay-ui/tea-timer/). Set a short duration, then start, pause, resume, and watch the visible done state. Reduced motion does not suspend the timer; removing a running element pauses it.

## Embed

Copy the single module beside your page, then serve it over HTTP:

~~~html
<script type="module" src="./tea-timer.js"></script>
<inlay-tea-timer></inlay-tea-timer>
~~~

For a bundler import `@brajesh31-dev/cinnabar-inlay-ui-tea-timer@1.0.0` from an authenticated GitHub Packages scope, or use the umbrella subpath `/tea-timer`. See [installation](https://github.com/brajesh31-dev/cinnabar-inlay-ui/blob/main/docs/INTEGRATION.md) for registry setup and offline archive checks.

## State

Duration is 1–900 whole seconds and remaining is in milliseconds. Methods match native actions; `inlay-timer` reports the state. This is not a background alarm. See the [complete API](https://github.com/brajesh31-dev/cinnabar-inlay-ui/blob/main/docs/API.md) for properties and custom events. Original code and artwork by Brajesh Kumar; keep the [MIT license](LICENSE) with redistributed copies.
