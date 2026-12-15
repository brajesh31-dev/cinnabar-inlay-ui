# Accessibility and interaction

| Control | Keyboard | Pointer and touch | Information independent of art |
| --- | --- | --- | --- |
| Pearl Fold | Tab to its summary, then Enter or Space | Tap the summary | Native expanded state and text label |
| Seal Selector | Tab into the selected option; arrows move between choices | Tap a labelled plaque | Native checked state, label, and optional description |
| Tea Timer | Tab to duration and controls, edit duration, then activate buttons | Tap Start, Pause, Resume, or Reset | Text countdown and announced state changes |

All SVG decoration is hidden from assistive technology. Focus remains visible on the active summary, selector or button. No component requires dragging; Tea Timer can be stopped at any point. Its polite announcement communicates start, pause, reset and expiration, not each update. It is an on-page tool rather than a device-level alarm.

The components honor `prefers-reduced-motion`: state still updates, but nonessential transitions do not play. Tea Timer continues measuring seconds while reducing decorative movement.

Verified in Chromium at desktop and 390px emulated mobile size with keyboard inputs, direct touchscreen dispatch and reduced-motion emulation. Physical devices, screen-reader speech across platforms, and non-Chromium engines have not been independently verified.


## Manual checks in a consuming application

Read the summary label with a screen reader and confirm the disclosed body isn't offered while closed. Work through the sealed radios and disabled fieldset at zoomed and narrow widths; verify you can see focus and the host's result doesn't duplicate a radio announcement. Check Tea Timer at start, pause, completion and reset without depending on the ring or lamp. Repeat with forced colors and reduced motion. The [preference tray](../examples/preference-tray/index.html) is a useful integration fixture, not a claim of full certification. Review [Compatibility](../COMPATIBILITY.md) and report a specific gap through [Support](../SUPPORT.md).
