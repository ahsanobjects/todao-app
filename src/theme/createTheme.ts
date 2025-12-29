import { Inter } from "next/font/google";
import { createTheme, ThemeOptions } from "@mui/material/styles";
import { tokens } from "./tokens";

// Global app font using next/font
export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

declare module "@mui/material/styles" {
  interface Palette {
    elevation: {
      low: string;
      medium: string;
      high: string;
    };
  }
  interface PaletteOptions {
    elevation?: {
      low: string;
      medium: string;
      high: string;
    };
  }
}

export type ThemeMode = "light" | "dark";

export const createAppTheme = (mode: ThemeMode = "dark") => {
  // For now we only define a dark palette, but the structure supports mode switching
  const palette: ThemeOptions["palette"] =
    mode === "dark"
      ? {
          mode: "dark",
          primary: tokens.color.primary,
          secondary: tokens.color.secondary,
          error: tokens.color.error,
          success: tokens.color.success,
          warning: tokens.color.warning,
          info: tokens.color.info,
          background: {
            default: tokens.color.background.default,
            paper: tokens.color.background.paper,
          },
          text: {
            primary: tokens.color.text.primary,
            secondary: tokens.color.text.secondary,
            disabled: tokens.color.text.disabled,
          },
          divider: tokens.color.divider,
        }
      : {
          mode: "light",
          primary: tokens.color.primary,
          secondary: tokens.color.secondary,
          error: tokens.color.error,
          success: tokens.color.success,
          warning: tokens.color.warning,
          info: tokens.color.info,
        };

  const theme = createTheme({
    palette,
    typography: {
      fontFamily: tokens.typography.fontFamily,
      h1: tokens.typography.h1,
      h2: tokens.typography.h2,
      h3: tokens.typography.h3,
      body1: tokens.typography.body1,
      body2: tokens.typography.body2,
      caption: tokens.typography.caption,
      button: {
        textTransform: "none",
        fontWeight: 600,
      },
    },
    shape: {
      borderRadius: tokens.radius.md,
    },
    spacing: (factor: number) => `${0.25 * factor}rem`,
    components: {
      MuiPaper: {
        styleOverrides: {
          root: {
            borderRadius: tokens.radius.lg,
            boxShadow: tokens.elevation.low,
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: tokens.radius.pill,
          },
        },
      },
      MuiTextField: {
        defaultProps: {
          variant: "outlined",
        },
      },
    },
  });

  // Attach custom elevation tokens on palette for easy access via theme
  (theme.palette as any).elevation = {
    low: tokens.elevation.low,
    medium: tokens.elevation.medium,
    high: tokens.elevation.high,
  };

  return theme;
};


