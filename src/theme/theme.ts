/**
 * dupeOS design tokens — modelled on iOS 26 "Liquid Glass" and carried
 * forward for iOS 27: system colours, translucent materials, continuous
 * corners and the SF-style type scale. Components should consume tokens
 * from here instead of hard-coding values.
 */
export const theme = {
  colors: {
    wallpaperTop: '#3A2E5C',
    wallpaperBottom: '#0D0B1F',

    // iOS system colours (dark appearance)
    systemBlue: '#0A84FF',
    systemGreen: '#30D158',
    systemIndigo: '#5E5CE6',
    systemOrange: '#FF9F0A',
    systemPink: '#FF375F',
    systemRed: '#FF453A',
    systemTeal: '#64D2FF',
    systemYellow: '#FFD60A',
    systemGray: '#8E8E93',

    // Liquid Glass material
    glassBorder: 'rgba(255,255,255,0.35)',
    glassBorderBright: 'rgba(255,255,255,0.65)',
    glassTint: 'rgba(255,255,255,0.12)',
    glassTintStrong: 'rgba(255,255,255,0.22)',
    glassSpecular: 'rgba(255,255,255,0.55)',
    glassShadow: 'rgba(0,0,0,0.35)',
    materialThick: 'rgba(36,30,54,0.62)',
    materialThin: 'rgba(255,255,255,0.08)',

    text: '#FFFFFF',
    textDim: 'rgba(255,255,255,0.65)',
    textTertiary: 'rgba(255,255,255,0.4)',
    separator: 'rgba(255,255,255,0.15)',
    danger: '#FF453A',
  },
  radius: {
    icon: 20, // continuous ("squircle") corners via borderCurve
    dock: 36,
    card: 26,
    sheet: 34,
    menu: 22,
    pill: 999,
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  type: {
    largeTitle: { fontSize: 34, fontWeight: '700' as const, letterSpacing: 0.4 },
    title: { fontSize: 22, fontWeight: '700' as const },
    headline: { fontSize: 17, fontWeight: '600' as const },
    body: { fontSize: 17, fontWeight: '400' as const },
    subhead: { fontSize: 15, fontWeight: '400' as const },
    footnote: { fontSize: 13, fontWeight: '400' as const },
    caption: { fontSize: 12, fontWeight: '400' as const },
  },
};
