import type { TextStyle } from 'react-native';

/**
 * Text styles for places that cannot use className (navigation options, TextInput).
 * Keep in sync with typography.css. React Native line heights are absolute,
 * so each one is fontSize * the ratio from the design.
 */
export const typography = {
  h1: { fontFamily: 'Poppins-Bold', fontSize: 32, lineHeight: 32 * 1.2 },
  h2: { fontFamily: 'Poppins-SemiBold', fontSize: 24, lineHeight: 24 * 1.3 },
  h3: { fontFamily: 'Poppins-SemiBold', fontSize: 20, lineHeight: 20 * 1.3 },
  h4: { fontFamily: 'Poppins-Medium', fontSize: 16, lineHeight: 16 * 1.4 },
  bodyLarge: { fontFamily: 'Poppins-Regular', fontSize: 16, lineHeight: 16 * 1.6 },
  bodyMedium: { fontFamily: 'Poppins-Regular', fontSize: 14, lineHeight: 14 * 1.6 },
  bodySmall: { fontFamily: 'Poppins-Regular', fontSize: 13, lineHeight: 13 * 1.6 },
  caption: { fontFamily: 'Poppins-Regular', fontSize: 11, lineHeight: 11 * 1.4 },
} as const satisfies Record<string, TextStyle>;
