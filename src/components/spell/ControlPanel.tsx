import { SPELL_ATTRIBUTE_CONFIG } from '../../config/spellAttributes';
import type {
  LayerStyle,
  LayerVisibility,
  SpellDictionaries,
  SpellSelection,
} from '../../types/spell';

interface ControlPanelProps {
  selection: SpellSelection;
  dictionaries: SpellDictionaries;
  visibility: LayerVisibility;
  layerStyles: LayerStyle;
  onSelectionChange: (selection: SpellSelection) => void;
  onVisibilityChange: (visibility: LayerVisibility) => void;
  onLayerStylesChange: (styles: LayerStyle) => void;
}

export function ControlPanel({
  selection,
  dictionaries,
  visibility,
  layerStyles,
  onSelectionChange,
  onVisibilityChange,
  onLayerStylesChange,
}: ControlPanelProps) {
  const update = <K extends keyof SpellSelection>(key: K, value: SpellSelection[K]) => {
    onSelectionChange({ ...selection, [key]: value });
  };

  const toggleLayer = (key: string) => {
    onVisibilityChange({ ...visibility, [key]: !(visibility[key] ?? true) });
  };

  const updateLayerStyle = (
    key: string,
    patch: { color?: string; opacity?: number },
  ) => {
    onLayerStylesChange({
      ...layerStyles,
      [key]: { ...layerStyles[key], ...patch },
    });
  };

  return (
    <aside className="panel control-panel">
      <h2>Spell Builder</h2>

      <label className="field">
        <span>Spell Name</span>
        <input
          type="text"
          value={selection.name}
          onChange={(e) => update('name', e.target.value)}
          placeholder="Enter spell name"
        />
      </label>

      {SPELL_ATTRIBUTE_CONFIG.map((attr) => {
        const options = Object.keys(dictionaries[attr.dictionaryKey]).sort();
        const selectionKey = attr.key as keyof SpellSelection;
        const value = selection[selectionKey] as string;

        return (
          <label key={attr.key} className="field">
            <span>{attr.label}</span>
            <select
              value={value}
              onChange={(e) => update(selectionKey, e.target.value)}
            >
              {options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        );
      })}

      <div className="layer-toggles">
        <h3>Layer Visibility &amp; Style</h3>
        {SPELL_ATTRIBUTE_CONFIG.map((attr) => {
          const color = layerStyles[attr.key]?.color ?? attr.color;
          const opacity = layerStyles[attr.key]?.opacity ?? 0.85;

          return (
            <div key={attr.key} className="layer-style-row">
              <label className="toggle-row">
                <input
                  type="checkbox"
                  checked={visibility[attr.key] ?? true}
                  onChange={() => toggleLayer(attr.key)}
                />
                <input
                  type="color"
                  value={color}
                  onChange={(e) =>
                    updateLayerStyle(attr.key, { color: e.target.value })
                  }
                  title={`${attr.label} color`}
                  className="color-picker"
                />
                {attr.label}
              </label>
              <label className="opacity-row">
                <span>Opacity {Math.round(opacity * 100)}%</span>
                <input
                  type="range"
                  min={0.1}
                  max={1}
                  step={0.05}
                  value={opacity}
                  onChange={(e) =>
                    updateLayerStyle(attr.key, {
                      opacity: parseFloat(e.target.value),
                    })
                  }
                />
              </label>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
