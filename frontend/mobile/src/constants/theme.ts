/**
 * theme
 *
 * Palette de couleurs et espacements centralisés du projet.
 * Tous les composants doivent importer `colors` / `spacing` depuis ce fichier
 * au lieu de coder des valeurs hexadécimales en dur.
 *
 * Remarques:
 * - L'application est volontairement en thème clair (`userInterfaceStyle: "light"`).
 * - Les teintes dorées (`gold`, `goldDark`, `goldSoft`) forment l'accent de la marque.
 */
export const colors = {
  transparent: "#00000000",
  semiTransparent: "rgba(255, 255, 255, 0.08)",
  // Fonds
  background: "#F7F4ED",
  surface: "#FFFFFF",
  surfaceMuted: "#FAF7F0",
  overlay: "rgba(0,0,0,0.5)",

  // Textes
  text: "#171717",
  textSecondary: "#222222",
  textMuted: "#6B6459",
  textSubtle: "#888888",
  textOnDark: "#FFFFFF",
  neutralText: "#333333",

  // Bordures
  border: "#E9E2D4",
  borderLight: "#E5E5E5",
  borderSoft: "#F0F0F0",
  borderDark: "#15120E",
  borderNav: "#E8E4DC",
  borderSearch: "#E6E0D5",

  // Accent doré
  gold: "#D8C36B",
  goldDark: "#C8A24A",
  goldSoft: "#F5E6B8",
  goldText: "#9A8038",
  goldArrow: "#A58D40",

  // États
  success: "#1B7A4B",
  successSoft: "#DDF4E4",
  successText: "#237844",
  warning: "#8A5A14",
  error: "#D9534F",
  errorStrong: "#B23A2C",
  neutralSoft: "#F2F2F2",
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 10,
  lg: 16,
  xl: 24,
} as const;
