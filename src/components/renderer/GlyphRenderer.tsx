import type { GlyphRendererProps } from '../../types/spell';
import { GlyphLayer } from './GlyphLayer';

const DEFAULT_SIZE = 400;

/**
 * Reusable SVG renderer for binary necklace glyphs.
 *
 * Accepts any number of overlaid layers. Does not depend on spell
 * attribute semantics — only radius + layer configs.
 */
export function GlyphRenderer({
  radius,
  layers,
  size = DEFAULT_SIZE,
  svgId = 'glyph-svg',
  showNodeIndices = false,
  interactive = false,
  onNodeToggle,
}: GlyphRendererProps) {
  const center = size / 2;
  const guideRadius = radius + 20;

  return (
    <svg
      id={svgId}
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      xmlns="http://www.w3.org/2000/svg"
      className="glyph-renderer"
    >
      <rect width={size} height={size} fill="#0d1117" rx={8} />

      {/* Reference circle */}
      <circle
        cx={center}
        cy={center}
        r={guideRadius}
        fill="none"
        stroke="#21262d"
        strokeWidth={1}
        strokeDasharray="4 4"
      />

      {/* Tick marks for all 13 positions */}
      {Array.from({ length: 13 }, (_, i) => {
        const angle = (2 * Math.PI * i) / 13 - Math.PI / 2;
        const innerR = guideRadius - 4;
        const outerR = guideRadius + 4;
        const x1 = center + innerR * Math.cos(angle);
        const y1 = center + innerR * Math.sin(angle);
        const x2 = center + outerR * Math.cos(angle);
        const y2 = center + outerR * Math.sin(angle);
        return (
          <line
            key={`tick-${i}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#30363d"
            strokeWidth={1}
          />
        );
      })}

      {layers.map((layer) => (
        <GlyphLayer
          key={layer.id}
          layer={layer}
          radius={radius}
          center={center}
          showNodeIndices={showNodeIndices}
          interactive={interactive}
          onNodeToggle={onNodeToggle}
        />
      ))}
    </svg>
  );
}
