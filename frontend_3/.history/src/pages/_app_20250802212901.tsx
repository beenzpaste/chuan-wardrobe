import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { MantineProvider, createTheme } from "@mantine/core";
import Navbar from "@/components/Navbar";

import "@mantine/core/styles.css";
import { theme } from "/Users/sheebang/wardrobe/frontend_3/theme";

export default function App({ Component, pageProps }: AppProps) {
  const theme = createTheme({
    fontFamily: 'San Francisco, sans-serif',
    fontFamilyMonospace: 'Monaco, Courier, monospace',
    headings: { fontFamily: 'Outfit, sans-serif' },
  });

  return (
    <MantineProvider theme={theme}>
      <Navbar />
      <Component {...pageProps} />
    </MantineProvider>
  );
}
