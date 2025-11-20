// Centralized Material-inspired color system for the app.
// Maintains backward compatibility with existing keys (primary, secondary, primaryText, secondaryText).

export const palette = {
  primary: { main: '#1976D2', light: '#63A4FF', dark: '#004BA0', contrastText: '#FFFFFF' },
  secondary: { main: '#FF9800', light: '#FFC947', dark: '#C66900', contrastText: '#000000' },
  accent: { main: '#1E90FF' }, // legacy accent blue
  success: { main: '#2E7D32' },
  error: { main: '#D32F2F' },
  warning: { main: '#ED6C02' },
  info: { main: '#0288D1' },
  background: { default: '#FAFAFA', paper: '#FFFFFF' },
  text: { primary: '#212121', secondary: '#616161', disabled: '#9E9E9E', inverse: '#FFFFFF' },
  divider: '#E0E0E0',
  grey: {
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#EEEEEE',
    300: '#E0E0E0',
    400: '#BDBDBD',
    500: '#9E9E9E',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
  },
  shadow: '#000000',
};

// Flattened convenience map for simpler imports (legacy + new keys)
export const colors = {
  // brand & primary set
  primary: palette.primary.main,
  primaryLight: palette.primary.light,
  primaryDark: palette.primary.dark,
  secondary: palette.secondary.main,
  secondaryLight: palette.secondary.light,
  secondaryDark: palette.secondary.dark,
  accent: palette.accent.main,
  error: palette.error.main,
  warning: palette.warning.main,
  success: palette.success.main,
  info: palette.info.main,
  background: palette.background.default,
  surface: palette.background.paper,
  textPrimary: palette.text.primary,
  textSecondary: palette.text.secondary,
  textDisabled: palette.text.disabled,
  divider: palette.divider,
  shadow: palette.shadow,
  grey50: palette.grey[50],
  grey100: palette.grey[100],
  grey200: palette.grey[200],
  grey300: palette.grey[300],
  grey400: palette.grey[400],
  grey500: palette.grey[500],
  grey600: palette.grey[600],
  grey700: palette.grey[700],
  grey800: palette.grey[800],
  grey900: palette.grey[900],
  // legacy keys retained
  primaryText: palette.text.primary,
  secondaryText: palette.text.secondary,
};

export default colors;
