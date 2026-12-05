import '@fontsource/mona-sans/400.css';
import '@fontsource/mona-sans/500.css';
import '@fontsource/mona-sans/600.css';
import '@fontsource/mona-sans/700.css';
import '@fontsource/geist-mono/500.css';
import '@fontsource/geist-mono/600.css';
import '@fontsource/geist-pixel/400.css';
import {getInputProps} from 'remotion';

// Neutral backgrounds (no green cast). Text tiers are bright enough for ~7:1 contrast on the page colour,
// following 10-foot / TV guidance (no thin weights, high contrast). Accent and stage colours come from the
// Reply 404 interface (Run Search mint, S1/S2/S3 stage colours, L/R markers) and the logo red.
const PALETTES = {
  midnight: {bg: '#060A14', s1: '#0D1424', s2: '#141D31', line: '#26344F', lineStrong: '#40537A', ink: '#F5F8FC', muted: '#C8D2E0', subtle: '#9DABC0', mintDim: '#1F4A3E'},
  onyx: {bg: '#050505', s1: '#111214', s2: '#18191C', line: '#2A2C31', lineStrong: '#474B53', ink: '#F7F7F5', muted: '#CDCFD3', subtle: '#A2A6AE', mintDim: '#24443A'},
};
export type PaletteName = keyof typeof PALETTES;
const chosen = ((getInputProps() as {palette?: PaletteName}).palette ?? 'midnight') as PaletteName;
const P = PALETTES[chosen] ?? PALETTES.midnight;

export const C = {
  ...P,
  mint: '#8ED2AD',      // UI primary (GEMTRA toggle, Run Search) = accepted / chosen
  red: '#FF5A63',       // logo red = rejected / uncertain
  amber: '#F2BE52',
  st1: '#7FB0F0',       // stage S1 colour in the UI
  st2: '#AEDB74',       // stage S2
  st3: '#66CDE3',       // stage S3
  L: '#4B97F0',
  R: '#EE6A4E',
};
export const STAGE = [C.st1, C.st2, C.st3];
export const F = {
  sans: '"Mona Sans", system-ui, sans-serif',   // GitHub's typeface (also used in GitHub Unwrapped, built with Remotion)
  mono: '"Geist Mono", ui-monospace, monospace', // Vercel Geist Mono: IDs, labels, numbers
  pixel: '"Geist Pixel", "Geist Mono", monospace', // accent only: chapter numbers and the task clock (echoes the logo)
};
// Type scale for 1080p video viewed at a distance (TV / LED guidance: secondary >= ~24 px, body >= ~28 px, titles >= 48 px).
export const T = {title: 64, body: 30, label: 24, small: 22, caption: 44};

/** Page colour with alpha, for scrims and label backings (keeps the palette's hue). */
export const bgA = (a: number) => {
  const h = C.bg.replace('#', '');
  return `rgba(${parseInt(h.slice(0, 2), 16)},${parseInt(h.slice(2, 4), 16)},${parseInt(h.slice(4, 6), 16)},${a})`;
};
