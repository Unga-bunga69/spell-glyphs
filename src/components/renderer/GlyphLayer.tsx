import type { GlyphLayerConfig } from '../../types/spell';
import { getNodePositions } from '../../utils/coordinates';
import { getActiveConnectionPairs } from '../../utils/necklace';

interface GlyphLayerProps {
  layer: GlyphLayerConfig;
  radius: number;
  center: number;
  showNodeIndices?: boolean;
  interactive?: boolean;
  onNodeToggle?: (index: number) => void;
}

/**
 * Renders a single attribute layer: connection lines and node markers.
 * This component is attribute-agnostic; it only reads binaryString + style.
 */
export function GlyphLayer({
  layer,
  radius,
  center,
  showNodeIndices = false,
  interactive = false,
  onNodeToggle,
}: GlyphLayerProps) {
  const nodes = getNodePositions(radius, center, center, layer.binaryString);
  const connections = getActiveConnectionPairs(layer.binaryString);

  if (!layer.visible) {
    return null;
  }

  return (
    <g
      className={`glyph-layer glyph-layer--${layer.id}`}
      opacity={layer.opacity}
      data-layer={layer.label}
    >
      {connections.map(([fromIdx, toIdx]) => {
        const from = nodes[fromIdx];
        const to = nodes[toIdx];
        return (
          <line
            key={`${layer.id}-line-${fromIdx}-${toIdx}`}
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
            stroke={layer.color}
            strokeWidth={2}
            strokeLinecap="round"
          />
        );
      })}

      {nodes.map((node) => (
        <g key={`${layer.id}-node-${node.index}`}>
          <circle
            cx={node.x}
            cy={node.y}
            r={node.active ? 6 : 3}
            fill={node.active ? layer.color : 'transparent'}
            stroke={node.active ? layer.color : '#4a5568'}
            strokeWidth={node.active ? 0 : 1}
            style={interactive ? { cursor: 'pointer' } : undefined}
            onClick={
              interactive && onNodeToggle
                ? () => onNodeToggle(node.index)
                : undefined
            }
          />
          {showNodeIndices && (
            <text
              x={node.x}
              y={node.y - 12}
              textAnchor="middle"
              fontSize={9}
              fill="#8b949e"
            >
              {node.index}
            </text>
          )}
        </g>
      ))}
    </g>
  );
}
