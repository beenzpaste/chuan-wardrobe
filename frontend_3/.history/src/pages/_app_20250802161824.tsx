import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { MantineProvider } from "@mantine/core";
import { ColorSchemeScript } from "@mantine/color-scheme";
import Navbar from "@/components/Navbar";

import "@mantine/core/styles.css";
import { theme } from "../theme";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <MantineProvider theme={theme}>
      <Navbar />
      <Component {...pageProps} />
    </MantineProvider>
  );
}
