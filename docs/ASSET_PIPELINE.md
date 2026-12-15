# Asset pipeline and provenance

The [lacquer inlay plate](../assets/lacquer-inlay.svg) is a local project SVG. Each instrument owns small ornamental artwork as part of its module. The published site and the package therefore have different asset lists. Do not convert those visuals to remote references or include unrelated demo art in a leaf package.

1. Trace which module and layer should change. Keep shadow art independent from other modules and avoid shared runtime requirements when an instrument can stay standalone.
2. Preserve the [original notice](../NOTICE.md) and MIT terms. If proposing any external image, font or other material, write down source, permissions and required attribution first. Do not assume the project license covers later imports.
3. Use repository-relative URLs. Test the built site at nested routes and keep the appropriate alternative text for informative illustrations. Ornamental SVG does not replace the native label.
4. Run normal and reduced motion against real input, then inspect package contents and the exact Pages copy before release. See [Design system](DESIGN_SYSTEM.md) and [Verification](VERIFICATION.md).
