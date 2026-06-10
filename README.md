# Spell Glyph Generator

A browser-based spell glyph generator inspired by GorillaOfDestiny's Spell Writing Guide. Encodes spell attributes as **13-bit binary necklaces** on a circular coordinate system and overlays them into a composite SVG glyph.

## Features

- **13-point circular encoding** — equally spaced nodes, binary necklace patterns
- **Multi-layer SVG renderer** — overlay any number of attribute layers with color and opacity
- **Spell Builder** — compose glyphs from Level, School, Damage Type, Area, Range, and Duration
- **Necklace Editor** — click nodes to design patterns and save them to the dictionary
- **Export** — download glyphs as SVG or PNG (PNG uses a temporary canvas for export only)
- **Extensible architecture** — add new attributes via config + dictionary data without touching the renderer

## Quick Start

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

## Architecture

```
src/
├── config/spellAttributes.ts   # Attribute definitions (extensible)
├── data/
│   ├── dictionaries.json       # Default 13-bit patterns
│   └── dictionaryStore.ts      # Load/save with localStorage
├── types/spell.ts              # TypeScript types
├── utils/
│   ├── necklace.ts             # Binary necklace math
│   ├── coordinates.ts          # Circle coordinate generation
│   └── export.ts               # SVG/PNG export
├── components/renderer/        # Attribute-agnostic SVG renderer
├── components/spell/           # Spell Builder UI panels
├── pages/                      # Spell Builder + Necklace Editor routes
└── hooks/                      # Dictionary and glyph composition hooks
```

## Binary Necklace Math

| Function | Purpose |
|---|---|
| `validateBinaryString` | Ensures exactly 13 `0`/`1` characters |
| `getActiveNodeIndices` | Returns indices of active (1) bits |
| `rotateNecklace` | Rotates pattern around the circle |
| `canonicalNecklace` | Lexicographically smallest rotation |
| `isUniqueNecklace` | Checks rotational uniqueness |
| `getActiveConnectionPairs` | Ordered line pairs for rendering |

## Adding a New Spell Attribute

1. Add patterns to `src/data/dictionaries.json` under a new key.
2. Extend the `SpellDictionaries` interface in `src/types/spell.ts`.
3. Add a `SpellAttributeDefinition` in `src/config/spellAttributes.ts`.
4. Extend `SpellSelection` and default selection in `useSpellGlyph.ts`.

No renderer changes are required.

## Dictionary Format

```json
{
  "schools": {
    "Fire": "1010010001000"
  },
  "damageTypes": {},
  "ranges": {},
  "areas": {},
  "durations": {},
  "levels": {}
}
```

Patterns saved in the Necklace Editor persist to `localStorage`.

## License

MIT
