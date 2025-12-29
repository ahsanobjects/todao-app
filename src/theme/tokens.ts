export const tokens = {
  // Ready for light/dark expansion if needed later
  color: {
    primary: {
      main: "#1976d2",
      dark: "#115293",
      light: "#63a4ff",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#9c27b0",
      dark: "#6a0080",
      light: "#d05ce3",
      contrastText: "#ffffff",
    },
    background: {
      default: "#0a0a0a",
      paper: "#111827",
    },
    text: {
      primary: "#f9fafb",
      secondary: "#9ca3af",
      disabled: "#6b7280",
    },
    divider: "rgba(148, 163, 184, 0.4)",
    error: {
      main: "#ef4444",
      dark: "#b91c1c",
      light: "#fca5a5",
      contrastText: "#ffffff",
    },
    success: {
      main: "#22c55e",
      dark: "#15803d",
      light: "#86efac",
      contrastText: "#052e16",
    },
    warning: {
      main: "#f59e0b",
      dark: "#b45309",
      light: "#fed7aa",
      contrastText: "#451a03",
    },
    info: {
      main: "#0ea5e9",
      dark: "#0369a1",
      light: "#7dd3fc",
      contrastText: "#0f172a",
    },
  },
  spacing: {
    xs: 0.5, // 4px
    sm: 1, // 8px
    md: 1.5, // 12px
    lg: 2, // 16px
    xl: 3, // 24px
    "2xl": 4, // 32px
  },
  radius: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    pill: 999,
  },
  elevation: {
    low: "0 1px 2px 0 rgba(15, 23, 42, 0.4)",
    medium: "0 8px 24px rgba(15, 23, 42, 0.65)",
    high: "0 18px 45px rgba(15, 23, 42, 0.85)",
  },
  typography: {
    fontFamily: '"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: {
      fontSize: "2.5rem",
      fontWeight: 700,
      lineHeight: 1.2,
    },
    h2: {
      fontSize: "2rem",
      fontWeight: 600,
      lineHeight: 1.3,
    },
    h3: {
      fontSize: "1.5rem",
      fontWeight: 600,
      lineHeight: 1.3,
    },
    body1: {
      fontSize: "1rem",
      fontWeight: 400,
      lineHeight: 1.6,
    },
    body2: {
      fontSize: "0.875rem",
      fontWeight: 400,
      lineHeight: 1.6,
    },
    caption: {
      fontSize: "0.75rem",
      fontWeight: 400,
      lineHeight: 1.4,
    },
  },
} as const;


