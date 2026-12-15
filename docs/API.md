# Component API

Import definitions on the client. A leaf entry registers only its own tag; the umbrella registers all three. Use `customElements.whenDefined(tag)` before synchronizing a property from an application state manager.

| Element | Public interface | Events |
| --- | --- | --- |
| `inlay-pearl-fold` | Boolean `open` property and reflecting attribute; label and body slots | `inlay-toggle` with `{open}` for a native disclosure |
| `inlay-seal-selector` | Reflecting form name/value attributes and configurable `options`; each option has a distinct string value and label and optional description | `inlay-change` with `{value}` for a native change |
| `inlay-tea-timer` | `duration` whole seconds, 1–900; `state` ready/running/paused/done; `remaining` in milliseconds; `start()`, `pause()`, `reset()` | `inlay-timer` with `{state}` on actions/natural completion |

Every custom event bubbles and composes. Script assignments such as opening the disclosure, setting a seal value, or changing the duration are not another native action. Timer methods are actions and can emit; changing the duration resets silently. Treat state values as local UI information, not proof of an external schedule.

## Form semantics matter

Seal Selector is associated with its containing or explicitly linked form. A valid named selection participates in `FormData`; disabled values are absent. Reset returns to the initial chosen value. Do not mirror it into a second hidden input with the same name. Native browser validation is separate from whatever the host does with a submitted value. See [Integration](INTEGRATION.md) and the [working preference tray](../examples/preference-tray/index.html) for a no-network example.
