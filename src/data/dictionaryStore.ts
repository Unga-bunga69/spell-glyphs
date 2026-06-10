import defaultDictionaries from './dictionaries.json';
import type { DictionaryCategory, SpellDictionaries } from '../types/spell';

const STORAGE_KEY = 'spell-glyphs-dictionaries';

/** Loads dictionaries from localStorage, falling back to bundled defaults. */
export function loadDictionaries(): SpellDictionaries {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as SpellDictionaries;
      return mergeDictionaries(defaultDictionaries, parsed);
    }
  } catch {
    // Fall through to defaults
  }
  return structuredClone(defaultDictionaries);
}

/** Persists dictionaries to localStorage. */
export function saveDictionaries(dictionaries: SpellDictionaries): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(dictionaries));
}

/** Merges stored overrides on top of defaults per category. */
function mergeDictionaries(
  defaults: SpellDictionaries,
  stored: SpellDictionaries,
): SpellDictionaries {
  const categories = Object.keys(defaults) as DictionaryCategory[];
  const merged = structuredClone(defaults);

  for (const category of categories) {
    merged[category] = {
      ...defaults[category],
      ...(stored[category] ?? {}),
    };
  }

  return merged;
}

/** Adds or updates a pattern in a dictionary category. */
export function setDictionaryEntry(
  dictionaries: SpellDictionaries,
  category: DictionaryCategory,
  name: string,
  binaryString: string,
): SpellDictionaries {
  return {
    ...dictionaries,
    [category]: {
      ...dictionaries[category],
      [name]: binaryString,
    },
  };
}

/** Returns all patterns in a category as a flat list. */
export function getCategoryPatterns(
  dictionaries: SpellDictionaries,
  category: DictionaryCategory,
): string[] {
  return Object.values(dictionaries[category]);
}
