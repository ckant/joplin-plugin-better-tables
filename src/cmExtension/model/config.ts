import type { TableStyleProps, TableThemeProps } from "codemirror-markdown-tables"

/**
 * Configuration for BetterTables.
 */
export interface Config {
  readonly platform: "desktop" | "mobile"
  readonly editorFontFamily: string
  readonly editorFontSizePixels: number
  readonly editorAutocompleteMarkup: boolean
  readonly editorAutoMatchingBraces: boolean
  readonly editorSpellcheckEnabled: boolean

  readonly lightTheme: Theme
  readonly userLightTheme: TableThemeProps
  readonly darkTheme: Theme
  readonly userDarkTheme: TableThemeProps

  readonly userStyle: TableStyleProps
  readonly handlePosition: "outside" | "inside"
  readonly lineWrapping: "wrap" | "nowrap"
}

type Theme =
  | "light"
  | "dark"
  | "minimalLight"
  | "minimalDark"
  | "githubLight"
  | "githubDark"
  | "githubSoftDark"
  | "macOsLight"
  | "macOsDark"
  | "oneDark"
