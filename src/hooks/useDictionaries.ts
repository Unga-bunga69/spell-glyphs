import { useCallback, useEffect, useState } from 'react';
import {
  loadDictionaries,
  saveDictionaries,
  setDictionaryEntry,
} from '../data/dictionaryStore';
import type { DictionaryCategory, SpellDictionaries } from '../types/spell';

/** React hook for dictionary state with localStorage persistence. */
export function useDictionaries() {
  const [dictionaries, setDictionaries] = useState<SpellDictionaries>(loadDictionaries);

  useEffect(() => {
    saveDictionaries(dictionaries);
  }, [dictionaries]);

  const updateEntry = useCallback(
    (category: DictionaryCategory, name: string, binaryString: string) => {
      setDictionaries((prev) => setDictionaryEntry(prev, category, name, binaryString));
    },
    [],
  );

  const resetDictionaries = useCallback(() => {
    setDictionaries(loadDictionaries());
  }, []);

  return { dictionaries, setDictionaries, updateEntry, resetDictionaries };
}
