import type { SpellAttributeDefinition } from '../types/spell';

/**
 * Spell attribute configuration.
 *
 * To add a new attribute later:
 * 1. Add entries to dictionaries.json under a new key
 * 2. Extend SpellDictionaries type
 * 3. Add a SpellAttributeDefinition here
 *
 * No renderer changes required.
 */
export const SPELL_ATTRIBUTE_CONFIG: SpellAttributeDefinition[] = [
  { key: 'level', label: 'Level', dictionaryKey: 'levels', color: '#c0392b' },
  { key: 'school', label: 'School', dictionaryKey: 'schools', color: '#2980b9' },
  {
    key: 'damageType',
    label: 'Damage Type',
    dictionaryKey: 'damageTypes',
    color: '#e67e22',
  },
  { key: 'area', label: 'Area of Effect', dictionaryKey: 'areas', color: '#27ae60' },
  { key: 'range', label: 'Range', dictionaryKey: 'ranges', color: '#8e44ad' },
  {
    key: 'duration',
    label: 'Duration',
    dictionaryKey: 'durations',
    color: '#16a085',
  },
];
