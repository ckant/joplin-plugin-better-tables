export interface Environment {
  readonly platform: "desktop" | "mobile"
}

/**
 * Joplin settings.
 */
export interface Settings {
  readonly editorFontFamily: string
  readonly editorFontSizePixels: number
  readonly editorAutocompleteMarkup: boolean
  readonly editorAutoMatchingBraces: boolean
  readonly editorSpellcheckEnabled: boolean

  readonly lightTheme: Theme
  readonly darkTheme: Theme

  readonly handlePosition: "inside" | "outside"
  readonly lineWrapping: "wrap" | "nowrap"

  // User style
  readonly styleFontFamily: string | undefined
  readonly styleFontSize: string | undefined

  readonly styleMenuFontFamily: string | undefined
  readonly styleMenuFontSize: string | undefined

  readonly styleDefaultHeaderAlignment: "left" | "center" | "right" | undefined

  // User light theme
  readonly lightThemeRowBackground: string | undefined
  readonly lightThemeHeaderRowBackground: string | undefined
  readonly lightThemeOddRowBackground: string | undefined
  readonly lightThemeEvenRowBackground: string | undefined

  readonly lightThemeBorderColor: string | undefined
  readonly lightThemeBorderHoverColor: string | undefined
  readonly lightThemeBorderActiveColor: string | undefined

  readonly lightThemeOutlineColor: string | undefined

  readonly lightThemeTextColor: string | undefined

  readonly lightThemeMenuBorderColor: string | undefined
  readonly lightThemeMenuBackground: string | undefined
  readonly lightThemeMenuHoverBackground: string | undefined
  readonly lightThemeMenuTextColor: string | undefined
  readonly lightThemeMenuHoverTextColor: string | undefined

  readonly lightThemeSelectAllFocusOverlay: string | undefined
  readonly lightThemeSelectAllBlurOverlay: string | undefined

  // User dark theme
  readonly darkThemeRowBackground: string | undefined
  readonly darkThemeHeaderRowBackground: string | undefined
  readonly darkThemeOddRowBackground: string | undefined
  readonly darkThemeEvenRowBackground: string | undefined

  readonly darkThemeBorderColor: string | undefined
  readonly darkThemeBorderHoverColor: string | undefined
  readonly darkThemeBorderActiveColor: string | undefined

  readonly darkThemeOutlineColor: string | undefined

  readonly darkThemeTextColor: string | undefined

  readonly darkThemeMenuBorderColor: string | undefined
  readonly darkThemeMenuBackground: string | undefined
  readonly darkThemeMenuHoverBackground: string | undefined
  readonly darkThemeMenuTextColor: string | undefined
  readonly darkThemeMenuHoverTextColor: string | undefined

  readonly darkThemeSelectAllFocusOverlay: string | undefined
  readonly darkThemeSelectAllBlurOverlay: string | undefined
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
