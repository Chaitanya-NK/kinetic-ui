import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "@kineticui/core/theme";
import { LocaleProvider, Toaster } from "@kineticui/ui";
import { App } from "./App";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider defaultMode="dark" defaultAccent="lime">
      <LocaleProvider locale="en-US">
        <App />
        <Toaster />
      </LocaleProvider>
    </ThemeProvider>
  </StrictMode>,
);
