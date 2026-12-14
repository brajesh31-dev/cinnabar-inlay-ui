# Architecture

Each control owns its state, stylesheet, and decorative SVG in an open shadow root. The gallery imports all three modules through the umbrella entry; standalone demos import only their control. The separate package tarballs use the same module bytes. No runtime fetch, animation library, third-party art, or shared stylesheet is required to render a control.

```mermaid
flowchart LR
    I[Native keyboard or pointer input] --> P[Control state]
    A[Public attributes and methods] --> P
    P --> S[Visible state and accessible semantics]
    P --> V[Decorative SVG and CSS motion]
    I --> E[Composed outward event]
    P --> T[Tea Timer schedules a bounded update]
    T --> P
```

- **Pearl Fold:** native details and summary hold the disclosure. State changes toggle the host `open` attribute without building an alternate accessibility tree. CSS stages the latch before the leaves and pearl reveal. The slotted content remains native.
- **Seal Selector:** a shadow radio group produces one configurable value. Form internals mirror that selection on the named host, including disabled propagation and reset. Labels and descriptions are assigned with `textContent`, not interpreted as markup.
- **Tea Timer:** the running state holds a monotonic deadline. Periodic updates derive elapsed time from that deadline, rather than subtracting a guessed interval. Pause captures current remaining time; disconnect clears the callback. The ring and lamp respond to the same value as the visible count.

Static checking covers relative entries and export paths. Chromium tests run on the actual gallery and the isolated demo routes. The package test creates tarballs, installs each offline into a temporary directory, and checks that an independent import registers only its own tag.
