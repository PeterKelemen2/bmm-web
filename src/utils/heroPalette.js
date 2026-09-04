import PALETTES from "@/assets/BMM/colors.json";

/*
  The six dominant colors of each game's hero image, turned into a gradient a game title
  can be painted with. The WPF app spends the same numbers on its window background — see
  Theme/HeroPalette.cs — so a title here carries the color of the game it names.

  <b>These are background palettes, and they cannot be used as text colors as they
  arrive.</b> The dominant color of a hero image is the night sky or the asphalt, so two
  or three of every six sit between 1.05:1 and 2.7:1 against SurfaceBase. At 1.05:1 the
  text is not dim, it is invisible.

  So each stop is lifted until it clears the ratio large text needs, and the lift moves
  lightness alone. Hue and saturation are what make Undercover amber and Underground
  orange-and-blue, and a lift toward white would wash exactly that out: the near-black
  #070300 of Undercover is a fully saturated orange with the lightness taken out of it,
  and raising only the lightness gives that orange back.
*/

/*
  WCAG asks 3:1 of large text, and this asks 4.5 — the threshold for text of any size.

  3:1 is legible but it does not look it here. The fixed half of the headline is
  TextPrimary at 13:1, and a stop that only just clears 3:1 reads as a dim patch beside
  it rather than as a colour. 4.5 costs a little of the darkest hues and buys a title
  that looks deliberate along its whole length.
*/
const MIN_CONTRAST = 4.5;

/** SurfaceBase, the fill the headline sits on. */
const SURFACE = "#16181D";

/** Past this a lifted stop reads as white and stops naming any game. */
const MAX_LIGHTNESS = 0.92;

/** Titles in the order GAMES holds them, against the hero image each one owns. */
const KEY_BY_GAME = {
  "Need for Speed Underground": "u.png",
  "Need for Speed Underground 2": "u2.png",
  "Need for Speed Most Wanted": "mw.png",
  "Need for Speed Carbon": "c.png",
  "Need for Speed ProStreet": "ps.png",
  "Need for Speed Undercover": "uc.png",
};

function toRgb(hex) {
  const n = Number.parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function toHex([r, g, b]) {
  const part = (v) =>
    Math.round(Math.min(255, Math.max(0, v)))
      .toString(16)
      .padStart(2, "0");
  return `#${part(r)}${part(g)}${part(b)}`;
}

/** Relative luminance, per WCAG 2.1. */
function luminance(hex) {
  const [r, g, b] = toRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

function rgbToHsl(hex) {
  const [r, g, b] = toRgb(hex).map((v) => v / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];

  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
  else if (max === g) h = ((b - r) / d + 2) / 6;
  else h = ((r - g) / d + 4) / 6;
  return [h, s, l];
}

function hslToRgb([h, s, l]) {
  if (s === 0) return [l * 255, l * 255, l * 255];

  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const channel = (t) => {
    let v = t;
    if (v < 0) v += 1;
    if (v > 1) v -= 1;
    if (v < 1 / 6) return p + (q - p) * 6 * v;
    if (v < 1 / 2) return q;
    if (v < 2 / 3) return p + (q - p) * (2 / 3 - v) * 6;
    return p;
  };
  return [channel(h + 1 / 3) * 255, channel(h) * 255, channel(h - 1 / 3) * 255];
}

/**
 * Raises the lightness of `hex` until it clears MIN_CONTRAST against the surface. Hue and
 * saturation never move, so the stop keeps the identity of the game it came from.
 *
 * A colour that already clears the ratio comes back untouched.
 */
export function liftForText(hex, surface = SURFACE) {
  if (contrast(hex, surface) >= MIN_CONTRAST) return hex;

  const [h, s] = rgbToHsl(hex);
  let [, , l] = rgbToHsl(hex);

  while (l < MAX_LIGHTNESS) {
    l = Math.min(MAX_LIGHTNESS, l + 0.01);
    const lifted = toHex(hslToRgb([h, s, l]));
    if (contrast(lifted, surface) >= MIN_CONTRAST) return lifted;
  }
  return toHex(hslToRgb([h, s, MAX_LIGHTNESS]));
}

/** Two stops this close read as one, and the gradient wastes a step on them. */
function tooClose(a, b) {
  const [x, y] = [toRgb(a), toRgb(b)];
  return Math.abs(x[0] - y[0]) + Math.abs(x[1] - y[1]) + Math.abs(x[2] - y[2]) < 36;
}

/**
 * The gradient stops of one game, dark end first.
 *
 * Sorted by luminance rather than by how much of the image each colour covers. Coverage
 * order puts the lifted near-blacks first and the light stops last in no pattern, which
 * reads as a flicker across a word; a sweep from the darkest stop to the lightest reads
 * as one object.
 */
export function heroStops(game) {
  const key = KEY_BY_GAME[game];
  if (!key || !PALETTES[key]) return [];

  const lifted = PALETTES[key].colors.map((c) => liftForText(c.hex));

  return lifted
    .sort((a, b) => luminance(a) - luminance(b))
    .filter((hex, index, all) => index === 0 || !tooClose(hex, all[index - 1]));
}

/**
 * A CSS gradient for the title of one game, or an empty string for a game with no
 * palette. The caller paints text with it through `background-clip: text`.
 *
 * The angle tilts a little off the horizontal, so a single line of text picks up a
 * change across its height as well as along its length.
 */
export function heroGradient(game) {
  const stops = heroStops(game);
  if (stops.length < 2) return "";
  return `linear-gradient(100deg, ${stops.join(", ")})`;
}
