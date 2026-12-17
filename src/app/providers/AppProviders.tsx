import type {ReactNode} from "react";
import {ThemeProvider} from "./ThemeProvider.tsx";
import {SnackbarProvider} from "notistack";

export const AppProviders = ({children}: { children: ReactNode }) => {
  return (
      <ThemeProvider>
        <SnackbarProvider
            maxSnack={3}
            autoHideDuration={3000}
            preventDuplicate
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
        >
          {children}
        </SnackbarProvider>
      </ThemeProvider>
  );
}