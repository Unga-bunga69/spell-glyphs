import { useMemo, useState } from 'react';
import { GlyphRenderer } from '../components/renderer/GlyphRenderer';
import type { DictionaryCategory, GlyphLayerConfig } from '../types/spell';
import { useDictionaries } from '../hooks/useDictionaries';
import {
  canonicalNecklace,
  emptyNecklace,
  getActiveNodeIndices,
  isUniqueNecklace,
  toggleBit,
  validateBinaryString,
} from '../utils/necklace';
import { getCategoryPatterns } from '../data/dictionaryStore';

const CATEGORIES: { key: DictionaryCategory; label: string }[] = [
  { key: 'schools', label: 'Schools' },
  { key: 'damageTypes', label: 'Damage Types' },
  { key: 'ranges', label: 'Ranges' },
  { key: 'areas', label: 'Areas' },
  { key: 'durations', label: 'Durations' },
  { key: 'levels', label: 'Levels' },
];

export function NecklaceEditorPage() {
  const { dictionaries, updateEntry } = useDictionaries();
  const [binaryString, setBinaryString] = useState(emptyNecklace());
  const [category, setCategory] = useState<DictionaryCategory>('schools');
  const [entryName, setEntryName] = useState('');
  const [message, setMessage] = useState<string | null>(null);

  const previewLayer: GlyphLayerConfig = useMemo(
    () => ({
      id: 'editor-preview',
      label: 'Editor Preview',
      binaryString,
      color: '#58a6ff',
      opacity: 1,
      visible: true,
    }),
    [binaryString],
  );

  const handleNodeToggle = (index: number) => {
    setBinaryString((prev) => toggleBit(prev, index));
    setMessage(null);
  };

  const handleBinaryInput = (value: string) => {
    if (value.length <= 13 && /^[01]*$/.test(value)) {
      const padded = value.padEnd(13, '0').slice(0, 13);
      setBinaryString(padded);
      setMessage(null);
    }
  };

  const handleSave = () => {
    if (!entryName.trim()) {
      setMessage('Enter a name for this pattern.');
      return;
    }
    if (!validateBinaryString(binaryString)) {
      setMessage('Invalid 13-bit binary string.');
      return;
    }

    const existing = getCategoryPatterns(dictionaries, category);
    const nameExists = dictionaries[category][entryName.trim()];

    if (
      !nameExists &&
      !isUniqueNecklace(binaryString, existing)
    ) {
      setMessage(
        `This necklace rotation already exists (canonical: ${canonicalNecklace(binaryString)}).`,
      );
      return;
    }

    updateEntry(category, entryName.trim(), binaryString);
    setMessage(`Saved "${entryName.trim()}" to ${category}.`);
  };

  const activeNodes = getActiveNodeIndices(binaryString);

  return (
    <div className="editor-layout">
      <aside className="panel editor-controls">
        <h2>Necklace Editor</h2>
        <p className="editor-description">
          Click nodes on the circle to toggle bits. The binary string updates
          live and can be saved into the spell dictionary.
        </p>

        <label className="field">
          <span>Binary String (13 bits)</span>
          <input
            type="text"
            value={binaryString}
            onChange={(e) => handleBinaryInput(e.target.value)}
            maxLength={13}
            className="binary-input"
          />
        </label>

        <div className="binary-stats">
          <div>
            <strong>Active nodes:</strong> {activeNodes.join(', ') || 'none'}
          </div>
          <div>
            <strong>Canonical:</strong>{' '}
            <code>{canonicalNecklace(binaryString)}</code>
          </div>
        </div>

        <label className="field">
          <span>Dictionary Category</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as DictionaryCategory)}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat.key} value={cat.key}>
                {cat.label}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Entry Name</span>
          <input
            type="text"
            value={entryName}
            onChange={(e) => setEntryName(e.target.value)}
            placeholder="e.g. Fire, Long Range"
          />
        </label>

        <button type="button" className="primary-btn" onClick={handleSave}>
          Save to Dictionary
        </button>

        {message && <p className="editor-message">{message}</p>}

        <button
          type="button"
          className="secondary-btn"
          onClick={() => {
            setBinaryString(emptyNecklace());
            setMessage(null);
          }}
        >
          Clear All Bits
        </button>
      </aside>

      <section className="panel editor-preview">
        <h2>Geometry Preview</h2>
        <GlyphRenderer
          radius={140}
          layers={[previewLayer]}
          size={460}
          svgId="editor-glyph-svg"
          showNodeIndices
          interactive
          onNodeToggle={handleNodeToggle}
        />
      </section>
    </div>
  );
}
