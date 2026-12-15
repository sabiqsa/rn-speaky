/**
 * Colors for places that cannot use className (SafeAreaView, navigation options, icons).
 * Keep in sync with colors.css.
 */
export const colors = {
  // Primary
  linguaPurple: '#6C4EF5',
  linguaDeepPurple: '#5B3BF6',
  linguaBlue: '#4D8BFF',
  linguaGreen: '#21C16B',

  // Semantic
  success: '#21C16B',
  warning: '#FFC800',
  streak: '#FF8A00',
  error: '#FF4D4F',
  info: '#4D8BFF',

  // Neutrals
  textPrimary: '#0D132B',
  textSecondary: '#6B7280',
  border: '#E5E7EB',
  surface: '#F6F7FB',
  background: '#FFFFFF',

  // Speech bubbles
  bubbleBlue: '#EEF5FD',
  bubblePurple: '#F6F6FD',
  bubbleRed: '#FCF3EE',
  bubbleRedText: '#E8281E',

  // Home cards
  goal: '#FEF7EE',
  goalTrack: '#FEE7CE',
  goalFill: '#FE8606',
  planPurple: '#674DFA',
  planRed: '#FF6C6B',
  planRing: '#7D839C',

  // Lesson cards
  lessonDone: '#5FBF35',
  lessonActive: '#EDE4FC',
  lessonBorder: '#CBB8F2',
  lessonBadge: '#DCCDFB',

  // Audio lesson
  callEnd: '#EE4B43',
  callScene: '#F3F0FD',
} as const;
