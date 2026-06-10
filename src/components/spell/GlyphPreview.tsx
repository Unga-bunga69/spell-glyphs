import type { GlyphLayerConfig } from '../../types/spell';
import { GlyphRenderer } from '../renderer/GlyphRenderer';

interface GlyphPreviewProps {
  spellName: string;
  layers: GlyphLayerConfig[];
  radius?: number;
}

export function GlyphPreview({ spellName, layers, radius = 120 }: GlyphPreviewProps) {
  return (
    <section className="panel preview-panel">
      <h2>{spellName || 'Untitled Spell'}</h2>
      <div className="preview-container">
        <GlyphRenderer
          radius={radius}
          layers={layers}
          size={420}
          svgId="spell-glyph-svg"
        />
      </div>
      <p className="preview-caption">
        Overlay of {layers.filter((l) => l.visible).length} active attribute
        {layers.filter((l) => l.visible).length !== 1 ? 's' : ''}
      </p>
    </section>
  );
}
