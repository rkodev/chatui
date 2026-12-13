# Shared icons

`icons.json` is the single source of truth for the ChatUI icon set. Web,
Android, and the Rust desktop client render the same 24 × 24 stroke geometry so
the applications feel like one product.

## Style contract

- 24 × 24 viewBox, no padding beyond the glyph.
- `stroke-width: 1.7`, round caps, round joins, no fill.
- Icons inherit the current text color (CSS `currentColor`, Compose tint,
  Slint `colorize`) and must remain legible at 16–24 px.
- Drawings are path-only. Keep every glyph on the same optical grid; do not
  embed brand colors, shadows, or raster assets.

## Regenerate the platform copies

```bash
node scripts/sync-icons.mjs          # write web, Android, and desktop files
node scripts/sync-icons.mjs --check  # fail if a generated file is stale
```

The generated files are:

- `web/src/ui/icons.generated.ts`
- `android/core/designsystem/src/main/kotlin/dev/chatui/core/designsystem/ChatIcons.kt`
- `rust/crates/chatui-ui/src/icons/*.svg`

Edit `icons.json` and rerun the script. Do not hand-edit generated icons; a
`--check` run is part of the icon review when adding or changing a glyph.
