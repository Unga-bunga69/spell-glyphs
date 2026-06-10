import { useState } from 'react';
import { SPELL_ATTRIBUTE_CONFIG } from '../../config/spellAttributes';
import type { GlyphLayerConfig } from '../../types/spell';
import { getNodePositions } from '../../utils/coordinates';
import { canonicalNecklace, getActiveNodeIndices } from '../../utils/necklace';
import { exportSvgAsPng, exportSvgElement } from '../../utils/export';

interface InfoPanelProps {
  layers: GlyphLayerConfig[];
  spellName: string;
}

export function InfoPanel({ layers, spellName }: InfoPanelProps) {
  const [exporting, setExporting] = useState(false);
  const radius = 120;
  const center = 210;

  const handleSvgExport = () => {
    const svg = document.getElementById('spell-glyph-svg') as SVGSVGElement | null;
    if (svg) {
      const safeName = (spellName || 'spell-glyph').replace(/\s+/g, '-').toLowerCase();
      exportSvgElement(svg, `${safeName}.svg`);
    }
  };

  const handlePngExport = async () => {
    const svg = document.getElementById('spell-glyph-svg') as SVGSVGElement | null;
    if (!svg) return;

    setExporting(true);
    try {
      const safeName = (spellName || 'spell-glyph').replace(/\s+/g, '-').toLowerCase();
      await exportSvgAsPng(svg, `${safeName}.png`, 2);
    } finally {
      setExporting(false);
    }
  };

  return (
    <aside className="panel info-panel">
      <h2>Glyph Data</h2>

      <div className="attribute-data">
        {layers.map((layer) => {
          const activeNodes = getActiveNodeIndices(layer.binaryString);
          const nodes = getNodePositions(radius, center, center, layer.binaryString)
            .filter((n) => n.active)
            .map((n) => `P${n.index}(${n.x.toFixed(0)},${n.y.toFixed(0)})`);

          return (
            <div key={layer.id} className="attribute-block">
              <h3>
                <span
                  className="color-swatch"
                  style={{ backgroundColor: layer.color }}
                />
                {layer.label}
              </h3>
              <dl>
                <dt>Binary</dt>
                <dd>
                  <code className="binary-string">{layer.binaryString}</code>
                </dd>
                <dt>Canonical</dt>
                <dd>
                  <code className="binary-string">
                    {canonicalNecklace(layer.binaryString)}
                  </code>
                </dd>
                <dt>Active Nodes</dt>
                <dd>{activeNodes.join(', ') || 'none'}</dd>
                <dt>Positions</dt>
                <dd className="positions">{nodes.join(' · ') || '—'}</dd>
              </dl>
            </div>
          );
        })}
      </div>

      <div className="export-actions">
        <button type="button" onClick={handleSvgExport}>
          Export SVG
        </button>
        <button type="button" onClick={handlePngExport} disabled={exporting}>
          {exporting ? 'Exporting…' : 'Export PNG'}
        </button>
      </div>

      <div className="legend">
        <h3>Attribute Colors</h3>
        <ul>
          {SPELL_ATTRIBUTE_CONFIG.map((attr) => (
            <li key={attr.key}>
              <span
                className="color-swatch"
                style={{ backgroundColor: attr.color }}
              />
              {attr.label}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
