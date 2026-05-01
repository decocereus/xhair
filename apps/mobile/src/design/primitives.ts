export const spacing = {
  none: 0,
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 22,
  "2xl": 28,
  "3xl": 36,
  "4xl": 48,
  "5xl": 64
} as const;

export const radius = {
  none: 0,
  hairline: 2,
  sm: 6,
  md: 12,
  lg: 18,
  pill: 999
} as const;

export const stroke = {
  hairline: 1,
  emphasis: 2,
  scan: 3
} as const;

export const opacity = {
  disabled: 0.38,
  muted: 0.62,
  overlaySoft: 0.18,
  overlayMedium: 0.48,
  overlayStrong: 0.76
} as const;

export const duration = {
  quick: 120,
  base: 220,
  reveal: 480,
  scan: 900
} as const;

export const easing = {
  standard: "cubic-bezier(0.2, 0, 0, 1)",
  emphasized: "cubic-bezier(0.2, 0, 0, 1)"
} as const;

export type SpacingToken = keyof typeof spacing;
export type RadiusToken = keyof typeof radius;
