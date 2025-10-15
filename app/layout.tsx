import * as React from 'react';
import type { Metadata } from 'next';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';

export const metadata: Metadata = {
  title: 'Marwasco Admin',
  description: 'Admin panel for Marwasco Water Tanker Booking',
};

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#1565c0' },
    secondary: { main: '#1976d2' },
    background: { default: '#ffffff', paper: '#ffffff' },
  },
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
