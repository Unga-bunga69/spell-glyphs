import { useMemo } from 'react';
import { SPELL_ATTRIBUTE_CONFIG } from '../config/spellAttributes';
import type {
  GlyphLayerConfig,
  LayerStyle,
  LayerVisibility,
  SpellDictionaries,
  SpellSelection,
} from '../types/spell';
import { emptyNecklace } from '../utils/necklace';

const DEFAULT_SELECTION: SpellSelection = {
  name: 'Untitled Spell',
  level: 'Cantrip',
  school: 'Evocation',
  damageType: 'Fire',
  area: 'Sphere',
  range: 'Medium',
  duration: 'Instantaneous',
};

/** Resolves a dictionary value, falling back to an empty necklace. */
function resolvePattern(
  dictionaries: SpellDictionaries,
  category: keyof SpellDictionaries,
  key: string,
): string {
  return dictionaries[category][key] ?? emptyNecklace();
}

/** Maps spell selection + dictionaries into renderable glyph layers. */
export function useSpellGlyph(
  dictionaries: SpellDictionaries,
  selection: SpellSelection,
  visibility: LayerVisibility,
  layerStyles: LayerStyle = {},
): GlyphLayerConfig[] {
  return useMemo(() => {
    const selectionMap: Record<string, string> = {
      level: selection.level,
      school: selection.school,
      damageType: selection.damageType,
      area: selection.area,
      range: selection.range,
      duration: selection.duration,
    };

    return SPELL_ATTRIBUTE_CONFIG.map((attr) => ({
      id: attr.key,
      label: attr.label,
      binaryString: resolvePattern(
        dictionaries,
        attr.dictionaryKey,
        selectionMap[attr.key],
      ),
      color: layerStyles[attr.key]?.color ?? attr.color,
      opacity: layerStyles[attr.key]?.opacity ?? 0.85,
      visible: visibility[attr.key] ?? true,
    }));
  }, [dictionaries, selection, visibility, layerStyles]);
}

export { DEFAULT_SELECTION };
