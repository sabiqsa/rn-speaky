import { Image as ExpoImage } from 'expo-image';
import { styled } from 'nativewind';

/** The expo-image component with className support. Needed for SVG files. */
export const Image = styled(ExpoImage, { className: 'style' });
