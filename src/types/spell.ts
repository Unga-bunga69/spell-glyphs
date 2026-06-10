/**
 * Core type definitions for the spell glyph system.
 *
 * The renderer is attribute-agnostic: it only consumes GlyphLayerConfig arrays.
 * Spell-specific semantics live in configuration and dictionary data.
 */

/** Number of points in the circular encoding system. */
export const NECKLACE_BIT_COUNT = 13;

/** A 2D point on the glyph circle. */
export interface Point2D {
  x: number;
  y: number;
}

/** A node position with its index on the 13-point circle. */
export interface NodePosition extends Point2D {
  index: number;
  active: boolean;
}

/** Input for a single renderable glyph layer. */
export interface GlyphLayerInput {
  radius: number;
  binaryString: string;
}

/** Full configuration for one overlaid attribute layer. */
export interface GlyphLayerConfig {
  id: string;
  label: string;
  binaryString: string;
  color: string;
  opacity: number;
  visible: boolean;
}

/** Props for the reusable SVG glyph renderer. */
export interface GlyphRendererProps {
  /** Radius of the point circle in SVG units. */
  radius: number;
  /** Overlaid attribute layers to render. */
  layers: GlyphLayerConfig[];
  /** Total SVG viewport size (width = height). */
  size?: number;
  /** Optional id for export targeting. */
  svgId?: string;
  /** Show index labels on nodes (useful in editor). */
  showNodeIndices?: boolean;
  /** Allow clicking nodes (editor mode). */
  interactive?: boolean;
  /** Called when a node is toggled in interactive mode. */
  onNodeToggle?: (index: number) => void;
}

/**
 * JSON dictionary structure mapping human-readable names to 13-bit patterns.
 * Each category is independent and extensible.
 */
export interface SpellDictionaries {
  schools: Record<string, string>;
  damageTypes: Record<string, string>;
  ranges: Record<string, string>;
  areas: Record<string, string>;
  durations: Record<string, string>;
  levels: Record<string, string>;
}

export type DictionaryCategory = keyof SpellDictionaries;

/**
 * Defines a spell attribute for the UI and layer composition.
 * Adding a new attribute only requires a new entry here plus dictionary data.
 */
export interface SpellAttributeDefinition {
  /** Unique key used in spell state. */
  key: string;
  /** Display label in dropdowns. */
  label: string;
  /** Key into SpellDictionaries. */
  dictionaryKey: DictionaryCategory;
  /** Default layer stroke/fill color. */
  color: string;
}

/** User-selected values composing a spell. */
export interface SpellSelection {
  name: string;
  level: string;
  school: string;
  damageType: string;
  area: string;
  range: string;
  duration: string;
}

/** Per-attribute visibility toggles in the preview. */
export type LayerVisibility = Record<string, boolean>;

/** Per-attribute color and opacity overrides. */
export interface LayerStyleEntry {
  color?: string;
  opacity?: number;
}

export type LayerStyle = Record<string, LayerStyleEntry>;
