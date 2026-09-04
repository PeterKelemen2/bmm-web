/*
  The sample profile of the mockup on the home page.

  Every string here is shaped like the real thing — the six games the application
  supports, the mod names and sizes of a working Most Wanted profile, the .ini keys that
  the widescreen fix ships, the loader contest that two mods start, and the conflict
  lines of a profile where a later mod overrides an earlier one.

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
    id: "widescreen",
    name: "NFSMostWanted.WidescreenFix",
    kind: "Asi",
    game: "MostWanted",
    files: 4,
    size: "11 MB",
    enabled: true,
  },
  {
    id: "exopts",
    name: "NFSMW.ExOpts.v10.0.1.1337",
    kind: "Asi",
    game: "MostWanted",
    files: 4,
    size: "2 MB",
    enabled: true,
  },
  {
    id: "hdcontent",
    name: "4c35cb-NFS HD Content Support",
    kind: "Asi",
    game: "MostWanted",
    files: 8,
    size: "982 KB",
    enabled: true,
  },
  {
    id: "reflections",
    name: "NFSMWHDReflections",
    kind: "Asi",
    game: "MostWanted",
    files: 2,
    size: "254 KB",
    enabled: true,
  },
  {
    id: "rv1024",
    name: "NFSMWRV-1024x-Advanced",
    kind: "Binary",
    game: "MostWanted",
    files: 255,
    size: "373 MB",
    enabled: true,
  },
  {
    id: "uhud",
    name: "NFSMWUHUD11302024a",
    kind: "Binary",
    game: "MostWanted",
    files: 1205,
    size: "1066 MB",
    enabled: true,
    route: "Container engine",
  },
];

/*
  The Mod tab. An Asi mod ships one part and no questions, so it names no variant. A
  Binary mod ships several, and its script asks a question for some of them.
*/
export const VARIANTS = {
  rv1024: [
    {
      name: "Advanced 1024x textures",
      enabled: true,
      questions: [
        {
          id: "road",
          description: "Road texture resolution",
          type: "combobox",
          options: ["1024x", "2048x", "Keep the vanilla files"],
          value: "1024x",
        },
        { id: "props", description: "Replace the roadside props", type: "checkbox", value: true },
      ],
    },
    { name: "Reflection maps", enabled: true, questions: [] },
    {
      name: "Night lighting",
      enabled: false,
      problem:
        "BinaryScript.end line 214: the script names FrontEnd/FrontB.bun, and the game directory holds no such file.",
      questions: [],
    },
  ],
  uhud: [
    { name: "Unified HUD", enabled: true, questions: [] },
    {
      name: "Widescreen front end",
      enabled: true,
      questions: [
        {
          id: "ratio",
          description: "Front end aspect ratio",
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

  The editor comes from the value alone, and every editor is a guess. FPSLimit = -1
  looks like a number and ImproveGamepadSupport = 0 looks like a check box with five
  states, so every row carries the way back: the Text box hands the raw value over.
*/
export const SETTINGS_FILES = {
  widescreen: {
    header: '"NFSMostWanted.WidescreenFix" ships 1 .ini files, all at their shipped values.',
    files: [
      {
        name: "NFSMostWanted.WidescreenFix.ini",
        owner: "The settings of NFSMostWanted.WidescreenFix.asi.",
        sections: [
          {
            name: "LANGUAGE",
            rows: [
              {
                key: "Language",
                type: "text",
                value: "",
                comment: "Leave empty to follow the language of the game.",
              },
            ],
          },
          {
            name: "MAIN",
            rows: [
              { key: "FixHUD", type: "flag", value: true, comment: "Scale the HUD to the window." },
              {
                key: "FixFOV",
                type: "flag",
                value: true,
                comment: "Widen the field of view to match the aspect ratio.",
              },
              { key: "Scaling", type: "flag", value: true, comment: "Scale the 2D layers." },
              {
                key: "HudAspectRatioConstraint",
                type: "text",
                value: "Auto",
                comment: "Auto, or a ratio such as 16:9. Auto reads the window.",
              },
              { key: "FMVWidescreenMode", type: "flag", value: true, comment: "" },
              {
                key: "FEScale",
                type: "number",
                value: "1.00",
                comment: "The scale of the front end. 1.00 keeps the shipped size.",
              },
              { key: "FMVScale", type: "number", value: "1.00", comment: "" },
              { key: "AutoFitFE", type: "flag", value: true, comment: "" },
              { key: "AutoFitFMV", type: "flag", value: true, comment: "" },
            ],
          },
          {
            name: "MISC",
            rows: [
              {
                key: "SkipIntro",
                type: "flag",
                value: false,
                comment: "Skip the two logo movies at every start.",
              },
              {
                key: "FPSLimit",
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
  exopts: {
    header:
      '"NFSMW.ExOpts.v10.0.1.1337" ships 1 .ini files, 2 keys away from their shipped values.',
    files: [
      {
        name: "NFSMW.ExOpts.ini",
        owner: "The settings of NFSMW.ExOpts.asi.",
        warnings: ["Two keys of [GAMEPLAY] carry no comment, so no marker names them."],
        sections: [
          {
            name: "GAMEPLAY",
            rows: [
              {
                key: "DisableTraffic",
                type: "flag",
                value: false,
                comment: "Empty the streets outside a pursuit.",
              },
              { key: "FreeRoamCops", type: "flag", value: true, comment: "" },
              {
                key: "HeatLevel",
                type: "number",
                value: "3",
                comment: "The heat the free roam starts at. 1 to 6.",
              },
            ],
          },
          {
            name: "CAMERA",
            rows: [
              { key: "DriverCamera", type: "flag", value: true, comment: "Add the in-car view." },
              { key: "CameraFOV", type: "number", value: "75", comment: "Degrees. 45 to 120." },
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
*/
export const LOADERS = [
  {
    proxy: "vorbisFile.dll",
    supplier: "NFSMostWanted.WidescreenFix",
    detail: "ASI Loader 1.5 · 246 KB · the file the game directory holds now.",
    settled: false,
  },
  {
    proxy: "vorbisFile.dll",
    supplier: "4c35cb-NFS HD Content Support",
    detail: "ASI Loader 1.7 · 251 KB · a newer build of the same loader.",
    settled: false,
  },
  {
    proxy: "dinput8.dll",
    supplier: "NFSMW.ExOpts.v10.0.1.1337",
    detail: "Ultimate ASI Loader 6.4 · 397 KB · no other mod ships this path.",
    settled: true,
  },
];

export const CONFLICTS = [
  "FrontEnd/FrontB.bun — NFSMWUHUD11302024a overrides NFSMWRV-1024x-Advanced",
  "FrontEnd/FrontEnd.bun — NFSMWUHUD11302024a overrides NFSMWRV-1024x-Advanced",
  "CARS/GTO/TEXTURE.BIN — NFSMWRV-1024x-Advanced overrides 4c35cb-NFS HD Content Support",
  "GLOBAL/GlobalB.lzc — NFSMWUHUD11302024a overrides NFSMWRV-1024x-Advanced",
  "TRACKS/STREAML2RA.BUN — NFSMWRV-1024x-Advanced overrides 4c35cb-NFS HD Content Support",
  "scripts/NFSMostWanted.WidescreenFix.ini — NFSMW.ExOpts.v10.0.1.1337 overrides NFSMostWanted.WidescreenFix",
];

export const LOG = [
  "08:44:02  BlackBox Mod Manager 0.1.0",
  "08:44:02  Game: Need for Speed Most Wanted (D:/Games/NFS Most Wanted)",
  "08:44:02  Mod store: D:/BMM/store — 6 mods, 1673 files",
  '08:44:03  Profile "Default" loaded. 6 mods, 6 enabled.',
  "08:44:03  Loader contest at vorbisFile.dll has no answer. 2 suppliers.",
  "08:46:51  Deploy started. Staging into D:/BMM/workspace/staging.",
  "08:46:51  Vanilla baseline verified. 3417 files, 2.1 GB.",
  "08:47:14  NFSMostWanted.WidescreenFix — 4 files linked.",
  "08:47:14  NFSMW.ExOpts.v10.0.1.1337 — 4 files linked.",
  "08:47:15  4c35cb-NFS HD Content Support — 8 files linked.",
  "08:47:15  NFSMWHDReflections — 2 files linked.",
  "08:47:38  NFSMWRV-1024x-Advanced — 255 files through the container engine.",
  "08:48:02  NFSMWUHUD11302024a — 1205 files through the container engine.",
  "08:48:09  6 conflicts. A later mod wins each one.",
  "08:48:11  Staging swapped into place. 17 files from mods.",
  "08:48:11  Deploy finished in 1 minute 20 seconds.",
];

export const PATHS = [
  "D:/Games/NFS Most Wanted",
  "D:/Tools/Binary 2.8.3",
  "D:/BMM/store",
  "D:/BMM/workspace",
];
