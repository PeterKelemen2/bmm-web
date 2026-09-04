/*
  The glyphs of the window, copied from src/BlackboxModManager.App/Theme/Icons.xaml.

  WPF path data and SVG path data share the same grammar for M, L, A and Z, so every
  string below is the XAML geometry unchanged. What the XAML cannot express is a shared
  coordinate space: each geometry there starts at the origin and carries its own true
  size, and IconGlyph centers it without scaling.

  `t` restores that centering here. It is the translation that puts the geometry in the
  middle of a 16 by 16 box, so one viewBox and one `size` prop serve every icon.

  `fill: true` marks the two closed geometries. Every other one is a stroke.
*/
export const BMM_ICONS = {
  /** The import button. A 12 by 12 cross. */
  plus: { d: "M 0,6 L 12,6 M 6,0 L 6,12", t: [2, 2] },

  /** Move up and move down. */
  "chevron-up": { d: "M 0,5 L 5,0 L 10,5", t: [3, 5.5] },
  "chevron-down": { d: "M 0,0 L 5,5 L 10,0", t: [3, 5.5] },

  /** The arrow of a menu item that opens a submenu. */
  "chevron-right": { d: "M 0,0 L 4,4 L 0,8", t: [6, 4] },

  /** The mark of the chosen item of a menu, and of a checked box. */
  check: { d: "M 0,3.5 L 3.5,7 L 9.5,0", t: [3.25, 4.5] },

  /** Remove. A lid, a handle, a body, and two ribs. */
  trash: {
    d: "M 0,3 L 13,3 M 4.5,3 L 4.5,1 L 8.5,1 L 8.5,3 M 1.5,3 L 2.5,13 L 10.5,13 L 11.5,3 M 5,6 L 5,10.5 M 8,6 L 8,10.5",
    t: [1.5, 1],
  },

  /**
   * The config button. Two rails with one knob each. A gear is the other convention and
   * it needs a dozen teeth, and a tooth of that size lands below one pixel on the
   * software rasterizer that the WPF app targets.
   */
  settings: {
    d: "M 0,4 L 13,4 M 0,10 L 13,10 M 2.6,4 A 1.6,1.6 0 1 1 5.8,4 A 1.6,1.6 0 1 1 2.6,4 M 7.2,10 A 1.6,1.6 0 1 1 10.4,10 A 1.6,1.6 0 1 1 7.2,10",
    t: [1.5, 1],
  },

  /** The warning of the action row. A triangle, a stem, and a dot. */
  warning: {
    d: "M 7,0.8 L 13.4,12 L 0.6,12 Z M 7,4.8 L 7,8.2 M 6.3,10.1 A 0.7,0.7 0 1 1 7.7,10.1 A 0.7,0.7 0 1 1 6.3,10.1",
    t: [1, 1.6],
  },

  /**
   * The spinner of the deploy button and the revert button. Three quarters of a circle,
   * which is the gap that makes a rotation readable. The translation puts the arc center
   * at 8,8, so a rotation about the middle of the box turns it in place.
   */
  spinner: { d: "M 7,1.5 A 5.5,5.5 0 1 1 1.5,7", t: [1, 1] },

  /** Copy to the clipboard. A board and a clip, both of straight lines. */
  clipboard: {
    d: "M 2.75,2 L 0.5,2 L 0.5,11.5 L 9.5,11.5 L 9.5,2 L 7.25,2 M 2.75,0.5 L 7.25,0.5 L 7.25,3.5 L 2.75,3.5 Z",
    t: [3, 2],
  },

  /** Open a directory in the file manager. A back plate, a tab, and a front plate. */
  folder: {
    d: "M 0.75,10.25 L 0.75,1.75 L 4.75,1.75 L 6.25,3.75 L 12.25,3.75 L 12.25,10.25 Z",
    t: [1.5, 2],
  },

  /** The mark on the Loader tab while a loader contest has no answer. */
  dot: { d: "M 0,3 A 3,3 0 1 1 6,3 A 3,3 0 1 1 0,3", t: [5, 5], fill: true },

  /** The profile menu. Three dots. */
  more: {
    d: "M 0.4,6 A 0.9,0.9 0 1 1 2.2,6 A 0.9,0.9 0 1 1 0.4,6 M 4.7,6 A 0.9,0.9 0 1 1 6.5,6 A 0.9,0.9 0 1 1 4.7,6 M 9.0,6 A 0.9,0.9 0 1 1 10.8,6 A 0.9,0.9 0 1 1 9.0,6",
    t: [2.4, 2],
  },

  /** The drag handle of the mod row. Three short dashes. */
  grip: { d: "M 0,0 L 10,0 M 0,4 L 10,4 M 0,8 L 10,8", t: [3, 4] },
};

export const BMM_ICON_NAMES = Object.keys(BMM_ICONS);
