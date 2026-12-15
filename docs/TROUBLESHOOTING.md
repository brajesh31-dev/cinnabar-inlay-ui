# Troubleshooting Cinnabar Inlay

| Symptom | What to check |
| --- | --- |
| The tag renders without a control | Confirm JavaScript module loading over HTTP and the correct leaf/tag pairing |
| A standalone demo works locally but not on Pages | Check project-relative URLs and the built staging allowlist; compare the source revision marker |
| Pearl content isn't announced or a link is caught by the disclosure toggle | Keep an informative text label in the summary's slot and place interactive elements in the body |
| Seal value is missing from FormData | Check the host has a name, belongs to the form, and is not disabled through an ancestor fieldset; verify `ElementInternals` on your browser |
| Seal value appears twice | Don't give a second hidden input the same name when using the form-associated element |
| Property changes don't emit a custom event | Programmatic hydration is intentionally silent; test a native action instead |
| Timer stopped after navigating/disconnecting | That is expected; it only runs within a connected page instance, not as a background alarm |
| No panel glide or shell transition | Check reduced motion; the final expanded state must still work |
| Package lookup fails | Confirm the owner scope uses the authorized GitHub Packages registry and a known pinned version |

Use [Support](../SUPPORT.md) with browser, exact route/version, expected native result, observed animation or event, and a minimal fictional input. Do not attach tokens or private form data.
