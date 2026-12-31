// UI strings the browser scripts need, embedded by Portfolio.astro for the current language.
export interface ClientStrings {
  copied: string;
  copy: string;
  camStart: string;
  camStop: string;
  sampleCaption: string;
  yourImage: string;
  webcam: string;
  skillMatches: string;
  skillMatch1: string;
  skillNone: string;
  st: Record<string, string>;
}

const el = document.getElementById("client-strings");
export const S: ClientStrings = JSON.parse(el?.textContent || "{}");

// Fired by ui.ts when the colour theme changes, so canvases can redraw with the new tokens.
export const THEME_EVENT = "themechange";
