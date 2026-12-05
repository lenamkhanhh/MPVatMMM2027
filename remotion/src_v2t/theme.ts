import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';

// Tokens sampled from the Reply 404 interface capture (fig2/fig3, 25 Oct 2026) and the approved logo.
export const C = {
  bg: '#0B100D',        // UI page background
  s1: '#121915',        // surface 1 (UI side panel #141A17)
  s2: '#18211C',
  line: '#26322B',      // hairline
  lineStrong: '#3A4A41',
  ink: '#EEF3EF',
  muted: '#A7B6AD',
  subtle: '#8A9E92',   // was #6F8177 (4.3:1); now ~6:1 on bg
  mint: '#8ED2AD',      // UI primary (GEMTRA toggle, Run Search) = accepted / chosen
  mintDim: '#2E4A3C',
  red: '#FF4D57',       // logo red = rejected / uncertain
  amber: '#E9B44C',
  st1: '#78A9E8',       // stage S1 colour in the UI
  st2: '#A8D56F',       // stage S2
  st3: '#62C6DC',       // stage S3
  L: '#3589E8',
  R: '#DF5E43',
};
export const STAGE = [C.st1, C.st2, C.st3];
export const F = {
  sans: 'Inter, system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, monospace',
};
