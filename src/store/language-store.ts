import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { languages } from '@/data/languages';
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
      // The saved language may have been removed from the app. The user then picks a new one.
      merge: (saved, current) => {
        const savedCode = (saved as Partial<LanguageState> | undefined)?.selectedLanguage;
        const language = languages.find(({ code }) => code === savedCode);
        return { ...current, selectedLanguage: language?.code ?? null };
      },
    },
  ),
);
