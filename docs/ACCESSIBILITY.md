# Accessibility and interaction

| Control | Keyboard | Pointer and touch | Information independent of art |
| --- | --- | --- | --- |
| Pearl Fold | Tab to its summary, then Enter or Space | Tap the summary | Native expanded state and text label |
| Seal Selector | Tab into the selected option; arrows move between choices | Tap a labelled plaque | Native checked state, label, and optional description |
| Tea Timer | Tab to duration and controls, edit duration, then activate buttons | Tap Start, Pause, Resume, or Reset | Text countdown and announced state changes |

All SVG decoration is hidden from assistive technology. Focus remains visible on the active summary, selector or button. No component requires dragging; Tea Timer can be stopped at any point. Its polite announcement communicates start, pause, reset and expiration, not each update. It is an on-page tool rather than a device-level alarm.

The components honor `prefers-reduced-motion`: state still updates, but nonessential transitions do not play. Tea Timer continues measuring seconds while reducing decorative movement.

Verified in Chromium at desktop and 390px emulated mobile size with keyboard inputs, direct touchscreen dispatch and reduced-motion emulation. Physical devices, screen-reader speech across platforms, and non-Chromium engines have not been independently verified.
