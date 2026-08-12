# Aspect viewing

Folders:

- `1920by1080/` — 16:9 · 1920×1080
- `9by16/` — 9:16 · 1080×1920

Open the hub:

```bash
open widgets/index.html
```

Or jump straight to a mode:

```bash
open widgets/1920by1080/index.html
open widgets/9by16/index.html
```

On every page, use the sticky header **Switch to 16:9 / 9:16** button (also syncs via `?aspect=16-9` or `?aspect=9-16`).

Re-wire after regenerating a set:

```bash
node widgets/_wire-aspect.mjs
```
