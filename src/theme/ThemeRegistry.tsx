"use client";

import * as React from "react";
import { StyledEngineProvider } from "@mui/material/styles";
import { CssBaseline, ThemeProvider } from "@mui/material";
import type { ReactNode } from "react";
import { createAppTheme, ThemeMode } from "./createTheme";

type ThemeRegistryProps = {
  children: ReactNode;
  mode?: ThemeMode;
};

export function ThemeRegistry({ children, mode = "dark" }: ThemeRegistryProps) {
  const theme = React.useMemo(() => createAppTheme(mode), [mode]);

  return (
    <StyledEngineProvider injectFirst>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </StyledEngineProvider>
  );
}


