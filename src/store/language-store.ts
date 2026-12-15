import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { LanguageCode } from '@/types/learning';

type LanguageState = {
  /** Null until the user confirms a language. */
  selectedLanguage: LanguageCode | null;
  setSelectedLanguage: (code: LanguageCode | null) => void;
};

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      selectedLanguage: null,
      setSelectedLanguage: (code) => set({ selectedLanguage: code }),
    }),
    {
      name: 'language-storage',
      storage: createJSONStorage(() => AsyncStorage),
      // The root layout loads the saved language, so it knows when loading is done.
      skipHydration: true,
    },
  ),
);
