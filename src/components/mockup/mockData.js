/*
  The sample profile of the mockup on the home page.

  <b>Every mod here is invented.</b> No name, version, variant, or .ini key belongs to a
  real mod or a real author, and none of these is a claim about what any real mod ships.
  They are shaped like the real thing — a hash-prefixed import that arrived without a
  name, an .asi plugin with one .ini beside it, a Binary mod of several hundred megabytes
  that asks a question at install — because the panels only read as themselves when the
  data has that shape.

  What is not invented is the part that belongs to the games rather than to a modder: the
  six titles the application supports, the file paths a conflict names, and the loader
  proxy names an .asi loader takes.

  Nothing in this file is loaded from disk and nothing is deployed. It exists so a
  visitor can press the controls before downloading anything.
*/

export const GAMES = [
  "Need for Speed Underground",
  "Need for Speed Underground 2",
  "Need for Speed Most Wanted",
  "Need for Speed Carbon",
  "Need for Speed ProStreet",
  "Need for Speed Undercover",
];

export const PROFILES = ["Default", "Widescreen only", "Full overhaul"];

export const MODS = [
  {
    id: "display",
    name: "AsphaltFix.DisplayPatch",
    kind: "ASI",
    game: "MostWanted",
    files: 4,
    size: "11 MB",
    enabled: true,
  },
  {
    id: "extras",
    name: "NeonExtras.v4.2.0.881",
    kind: "ASI",
    game: "MostWanted",
    files: 4,
    size: "2 MB",
    enabled: true,
  },
  {
    /* An import that carried no name of its own takes the head of its hash. */
    id: "textures",
    name: "9fd21a-Chrome Texture Support",
    kind: "ASI",
    game: "MostWanted",
    files: 8,
    size: "982 KB",
    enabled: true,
  },
  {
    id: "mirrors",
    name: "MirrorWorks.Reflections",
    kind: "ASI",
    game: "MostWanted",
    files: 2,
    size: "254 KB",
    enabled: true,
  },
  {
    id: "roadvista",
    name: "RoadVista-2048x-Deluxe",
    kind: "Binary",
    game: "MostWanted",
    files: 255,
    size: "373 MB",
    enabled: true,
  },
  {
    id: "hudforge",
    name: "HudForge08152025b",
    kind: "Binary",
    game: "MostWanted",
    files: 1205,
    size: "1.0 GB",
    enabled: true,
    route: "Container engine",
  },
];

/*
  The Mod tab. An ASI mod ships one part and no questions, so it names no variant. A
  Binary mod ships several, and its script asks a question for some of them.
*/
export const VARIANTS = {
  roadvista: [
    {
      name: "Deluxe 2048x surfaces",
      enabled: true,
      questions: [
        {
          id: "road",
          description: "Road surface resolution",
          type: "combobox",
          options: ["1024x", "2048x", "Keep the vanilla files"],
          value: "2048x",
        },
        { id: "props", description: "Replace the roadside props", type: "checkbox", value: true },
      ],
    },
    { name: "Mirror maps", enabled: true, questions: [] },
    {
      name: "Dusk lighting",
      enabled: false,
      problem:
        "RoadVista.end line 214: the script names FrontEnd/FrontB.bun, and the game directory holds no such file.",
      questions: [],
    },
  ],
  hudforge: [
    { name: "Unified gauges", enabled: true, questions: [] },
    {
      name: "Widescreen menus",
      enabled: true,
      questions: [
        {
          id: "ratio",
          description: "Menu aspect ratio",
          type: "combobox",
          options: ["16:9", "16:10", "21:9", "Auto"],
          value: "Auto",
        },
      ],
    },
  ],
};

/*
  The Mod options tab. One group per section of the .ini, one row per key.

  The keys below are invented, and they are picked to cover every editor the panel can
  build: a flag that reads as a check box, a number, a free-text value, a key whose
  comment feeds the ? marker, and a key with no comment that therefore shows none.

  The editor comes from the value alone, and every editor is a guess. FrameCap = -1 looks
  like a number and CockpitView = 0 would look like a check box with five states, so
  every row carries the way back: the Text box hands the raw value over.
*/
export const SETTINGS_FILES = {
  display: {
    files: [
      {
        name: "AsphaltFix.DisplayPatch.ini",
        owner: "The settings of AsphaltFix.DisplayPatch.asi.",
        sections: [
          {
            name: "LANGUAGE",
            rows: [
              {
                key: "Locale",
                type: "text",
                value: "",
                comment: "Leave empty to follow the language of the game.",
              },
            ],
          },
          {
            name: "DISPLAY",
            rows: [
              {
                key: "ScaleHud",
                type: "flag",
                value: true,
                comment: "Scale the HUD to the window.",
              },
              {
                key: "WidenView",
                type: "flag",
                value: true,
                comment: "Widen the field of view to match the aspect ratio.",
              },
              { key: "LayerScaling", type: "flag", value: true, comment: "Scale the 2D layers." },
              {
                key: "HudRatioLock",
                type: "text",
                value: "Auto",
                comment: "Auto, or a ratio such as 16:9. Auto reads the window.",
              },
              { key: "MovieWidescreen", type: "flag", value: true, comment: "" },
              {
                key: "MenuScale",
                type: "number",
                value: "1.00",
                comment: "The scale of the front end. 1.00 keeps the shipped size.",
              },
              { key: "MovieScale", type: "number", value: "1.00", comment: "" },
              { key: "FitMenus", type: "flag", value: true, comment: "" },
              { key: "FitMovies", type: "flag", value: true, comment: "" },
            ],
          },
          {
            name: "EXTRAS",
            rows: [
              {
                key: "SkipOpeningMovies",
                type: "flag",
                value: false,
                comment: "Skip the two logo movies at every start.",
              },
              {
                key: "FrameCap",
                type: "number",
                value: "-1",
                comment: "-1 leaves the limit of the game in place.",
              },
              { key: "BorderlessWindow", type: "flag", value: false, comment: "" },
            ],
          },
        ],
      },
    ],
  },
  extras: {
    files: [
      {
        name: "NeonExtras.ini",
        owner: "The settings of NeonExtras.asi.",
        warnings: ["Two keys of [TRAFFIC] carry no comment, so no marker names them."],
        sections: [
          {
            name: "TRAFFIC",
            rows: [
              {
                key: "EmptyStreets",
                type: "flag",
                value: false,
                comment: "Empty the streets outside a pursuit.",
              },
              { key: "PatrolInFreeRoam", type: "flag", value: true, comment: "" },
              {
                key: "StartingHeat",
                type: "number",
                value: "3",
                comment: "The heat the free roam starts at. 1 to 6.",
              },
            ],
          },
          {
            name: "CAMERA",
            rows: [
              { key: "CockpitView", type: "flag", value: true, comment: "Add the in-car view." },
              { key: "ViewAngle", type: "number", value: "75", comment: "Degrees. 45 to 120." },
            ],
          },
        ],
      },
    ],
  },
};

/*
  The Loader tab. The game directory holds one file at each loader path, and several mods
  ship one each. The application never chooses for the user.

  The proxy names are real, because they name a file the game itself loads. The suppliers
  are the invented mods above.
*/
export const LOADERS = [
  {
    proxy: "vorbisFile.dll",
    candidates: [
      { mod: "AsphaltFix.DisplayPatch", identity: "ASI loader build 1.5, 246 KB" },
      { mod: "9fd21a-Chrome Texture Support", identity: "ASI loader build 1.7, 251 KB" },
    ],
    /* No answer yet. The deploy stops and asks until the profile names one. */
    supplier: null,
    sameFile: false,
  },
  {
    proxy: "dinput8.dll",
    candidates: [{ mod: "NeonExtras.v4.2.0.881", identity: "ASI loader build 2.0, 397 KB" }],
    supplier: "NeonExtras.v4.2.0.881",
    sameFile: false,
  },
];

/* The paths belong to the game. The mod names on each side are the invented ones. */
export const CONFLICTS = [
  "FrontEnd/FrontB.bun — HudForge08152025b overrides RoadVista-2048x-Deluxe",
  "FrontEnd/FrontEnd.bun — HudForge08152025b overrides RoadVista-2048x-Deluxe",
  "CARS/GTO/TEXTURE.BIN — RoadVista-2048x-Deluxe overrides 9fd21a-Chrome Texture Support",
  "GLOBAL/GlobalB.lzc — HudForge08152025b overrides RoadVista-2048x-Deluxe",
  "TRACKS/STREAML2RA.BUN — RoadVista-2048x-Deluxe overrides 9fd21a-Chrome Texture Support",
  "scripts/AsphaltFix.DisplayPatch.ini — NeonExtras.v4.2.0.881 overrides AsphaltFix.DisplayPatch",
];

export const LOG = [
  "This build is version 0.1.0.",
  "The window renders in hardware mode, because this process runs on Windows.",
  "The application data directory is C:/Users/You/AppData/Roaming/BlackBoxModManager.",
  "The machine data directory is C:/Users/You/AppData/Local/BlackBoxModManager.",
  "The mod store is D:/BMM/store. The settings name that place.",
  "This build manages 6 games: Need for Speed Underground (Underground1), Need for Speed Underground 2 (Underground2), Need for Speed Most Wanted (MostWanted), Need for Speed Carbon (Carbon), Need for Speed ProStreet (Prostreet), Need for Speed Undercover (Undercover).",
  "vorbisFile.dll: 2 mods supply this file, and the profile names none.",
  'Deploy the profile "Default".',
  "The snapshot holds 3417 files and 2148 MB.",
  "The link engine deploys 4 mods.",
  "AsphaltFix.DisplayPatch: 4 files by HardLink.",
  "NeonExtras.v4.2.0.881: 4 files by HardLink.",
  "9fd21a-Chrome Texture Support: 8 files by HardLink.",
  "MirrorWorks.Reflections: 2 files by HardLink.",
  "The container engine deploys 2 mods.",
  "The container engine applied 3 variants, rewrote 2 containers, and wrote 1460 files.",
  "The verify checked 3417 files and found no problem.",
  "The deploy put 17 files in place: 17 by HardLink.",
  "Ready.",
];

export const PATHS = [
  "D:/Games/NFS Most Wanted",
  "D:/Tools/Binary 2.8.3",
  "D:/BMM/store",
  "D:/BMM/workspace",
];
