import { useWindowDimensions } from 'react-native';
/**
 * CareBridge design tokens.
 * Identity: "care circle" — lavender mist ground #F7F3FF, deep plum
 * primary #5B2A86, warm peach accent #FF9E7D, ink #241433.
 * Display face Montserrat (700/800) via @expo-google-fonts/montserrat —
 * a NEW family, different from RescuePlate (Lexend, raspberry + lime,
 * cream ground, flat white bottom tab bar, typographic hero).
 * CareBridge instead uses a hub grid home, a card-stack hero, a top
 * header with hub chip row, and NO bottom tab bar. Refresh motif: a
 * care circle that closes (ring arc fills).
 */
export const palette = {
  ground: '#F7F3FF', groundDeep: '#EDE4FA',
  plum: '#5B2A86', plumDeep: '#3F1D5E', plumSoft: '#EDE4FA',
  peach: '#FF9E7D', peachDeep: '#E06A3B', peachSoft: '#FFE8DE',
  ink: '#241433', inkSoft: '#55466B', inkLight: '#9A8BAD',
  ok: '#2E7D4F', okSoft: '#DFF3E6', warn: '#B45309', warnSoft: '#FDEECB',
  error: '#B42318', errorSoft: '#FDECEA', success: '#2E7D4F', successSoft: '#DFF3E6',
  body: '#55466B', muted: '#C4B8D4', line: 'rgba(36, 20, 51, 0.12)',
  surface: '#FFFFFF', glass: 'rgba(255, 255, 255, 0.66)', glassStrong: 'rgba(255, 255, 255, 0.9)',
  sheet: 'rgba(255, 255, 255, 0.95)', aurora: ['#F7F3FF', '#EDE4FA', '#FFE8DE'] as const,
} as const;
export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 } as const;
export const radii = { sm: 12, md: 18, card: 26, sheet: 36, pill: 999, input: 22 } as const;
export const font = { display: 'Montserrat_700Bold', displayHeavy: 'Montserrat_800ExtraBold', bold: 'Montserrat_700Bold' } as const;
export const type = {
  display: { fontFamily: font.displayHeavy, fontSize: 36, lineHeight: 42, letterSpacing: 0.2 },
  displayWide: { fontFamily: font.displayHeavy, fontSize: 50, lineHeight: 56, letterSpacing: 0.2 },
  title: { fontFamily: font.display, fontSize: 24, lineHeight: 30, letterSpacing: 0.2 },
  subtitle: { fontSize: 17, lineHeight: 24, fontWeight: '700' as const },
  body: { fontSize: 15, lineHeight: 22, fontWeight: '400' as const },
  bodyStrong: { fontSize: 15, lineHeight: 22, fontWeight: '700' as const },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '600' as const, letterSpacing: 0.6 },
  label: { fontSize: 11, lineHeight: 14, fontWeight: '700' as const, letterSpacing: 1.1 },
} as const;
export const shadows = {
  card: { shadowColor: '#241433', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.09, shadowRadius: 24, elevation: 6 },
  glow: { shadowColor: '#5B2A86', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.32, shadowRadius: 18, elevation: 8 },
  float: { shadowColor: '#241433', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.07, shadowRadius: 12, elevation: 3 },
} as const;
export type Breakpoint = 'compact' | 'medium' | 'wide' | 'desktop';
export interface Responsive { breakpoint: Breakpoint; width: number; contentMaxWidth: number; pad: number; columns: number; twoPane: boolean; display: typeof type.display | typeof type.displayWide; }
export function useResponsive(): Responsive {
  const { width } = useWindowDimensions();
  if (width < 600) return { breakpoint: 'compact', width, contentMaxWidth: width, pad: 20, columns: 2, twoPane: false, display: type.display };
  if (width < 840) return { breakpoint: 'medium', width, contentMaxWidth: 640, pad: 28, columns: 2, twoPane: false, display: type.displayWide };
  if (width < 1280) return { breakpoint: 'wide', width, contentMaxWidth: 1024, pad: 32, columns: 2, twoPane: true, display: type.displayWide };
  return { breakpoint: 'desktop', width, contentMaxWidth: 1120, pad: 40, columns: 3, twoPane: true, display: type.displayWide };
}
