import { useState } from 'react';
import { ControlPanel } from '../components/spell/ControlPanel';
import { GlyphPreview } from '../components/spell/GlyphPreview';
import { InfoPanel } from '../components/spell/InfoPanel';
import { DEFAULT_SELECTION, useSpellGlyph } from '../hooks/useSpellGlyph';
import { useDictionaries } from '../hooks/useDictionaries';
import type { LayerStyle, LayerVisibility, SpellSelection } from '../types/spell';

const DEFAULT_VISIBILITY: LayerVisibility = {
  level: true,
  school: true,
  damageType: true,
  area: true,
  range: true,
  duration: true,
};

export function SpellBuilderPage() {
  const { dictionaries } = useDictionaries();
  const [selection, setSelection] = useState<SpellSelection>(DEFAULT_SELECTION);
  const [visibility, setVisibility] = useState<LayerVisibility>(DEFAULT_VISIBILITY);
  const [layerStyles, setLayerStyles] = useState<LayerStyle>({});

  const layers = useSpellGlyph(dictionaries, selection, visibility, layerStyles);

  return (
    <div className="spell-builder-layout">
      <ControlPanel
        selection={selection}
        dictionaries={dictionaries}
        visibility={visibility}
        layerStyles={layerStyles}
        onSelectionChange={setSelection}
        onVisibilityChange={setVisibility}
        onLayerStylesChange={setLayerStyles}
      />
      <GlyphPreview spellName={selection.name} layers={layers} />
      <InfoPanel layers={layers} spellName={selection.name} />
    </div>
  );
}
