import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { MantineProvider } from "@mantine/core";
import Navbar from "@/components/Navbar";

import "@mantine/core/styles.css";
import { theme } from "/Users/sheebang/wardrobe/frontend_3/theme.ts";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <MantineProvider theme={theme}>
      <Navbar />
      <Component {...pageProps} />
    </MantineProvider>
  );
}
