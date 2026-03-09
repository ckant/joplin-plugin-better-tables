import JoplinSettings from "api/JoplinSettings"

import { PluginSettings } from "./pluginSettings"
import { RawPluginSettings } from "./pluginSettingSection"

export interface PluginSettingsProviderProps {
  readonly joplinSettings: JoplinSettings
}

/**
 * Provides plugin settings from {@link joplinSettings}.
 */
export class PluginSettingsProvider {
  private readonly joplinSettings: JoplinSettings

  static create(props: PluginSettingsProviderProps): PluginSettingsProvider {
    return new PluginSettingsProvider(props)
  }

  private constructor(props: PluginSettingsProviderProps) {
    this.joplinSettings = props.joplinSettings
  }

  /**
   * Returns {@link PluginSettings} from {@link RawPluginSettings}.
   */
  async provide(): Promise<PluginSettings> {
    const rawSettings = await this.provideRawSettings()
    return {
      lightTheme: rawSettings.lightTheme,
      darkTheme: rawSettings.darkTheme,

      handlePosition: rawSettings.handlePosition,
      lineWrapping: rawSettings.lineWrapping,

      // User style
      styleFontFamily: trimToNil(rawSettings.styleFontFamily),
      styleFontSize: trimToNil(rawSettings.styleFontSize),

      styleMenuFontFamily: trimToNil(rawSettings.styleMenuFontFamily),
      styleMenuFontSize: trimToNil(rawSettings.styleMenuFontSize),

      styleDefaultHeaderAlignment: trimToNil(rawSettings.styleDefaultHeaderAlignment) as
        | "left"
        | "center"
        | "right"
        | undefined,

      // User light theme
      lightThemeRowBackground: trimToNil(rawSettings.lightThemeRowBackground),
      lightThemeHeaderRowBackground: trimToNil(rawSettings.lightThemeHeaderRowBackground),
      lightThemeOddRowBackground: trimToNil(rawSettings.lightThemeOddRowBackground),
      lightThemeEvenRowBackground: trimToNil(rawSettings.lightThemeEvenRowBackground),

      lightThemeBorderColor: trimToNil(rawSettings.lightThemeBorderColor),
      lightThemeBorderHoverColor: trimToNil(rawSettings.lightThemeBorderHoverColor),
      lightThemeBorderActiveColor: trimToNil(rawSettings.lightThemeBorderActiveColor),

      lightThemeOutlineColor: trimToNil(rawSettings.lightThemeOutlineColor),

      lightThemeTextColor: trimToNil(rawSettings.lightThemeTextColor),

      lightThemeMenuBorderColor: trimToNil(rawSettings.lightThemeMenuBorderColor),
      lightThemeMenuBackground: trimToNil(rawSettings.lightThemeMenuBackground),
      lightThemeMenuHoverBackground: trimToNil(rawSettings.lightThemeMenuHoverBackground),
      lightThemeMenuTextColor: trimToNil(rawSettings.lightThemeMenuTextColor),
      lightThemeMenuHoverTextColor: trimToNil(rawSettings.lightThemeMenuHoverTextColor),

      lightThemeSelectAllFocusOverlay: trimToNil(rawSettings.lightThemeSelectAllFocusOverlay),
      lightThemeSelectAllBlurOverlay: trimToNil(rawSettings.lightThemeSelectAllBlurOverlay),

      // User dark theme
      darkThemeRowBackground: trimToNil(rawSettings.darkThemeRowBackground),
      darkThemeHeaderRowBackground: trimToNil(rawSettings.darkThemeHeaderRowBackground),
      darkThemeOddRowBackground: trimToNil(rawSettings.darkThemeOddRowBackground),
      darkThemeEvenRowBackground: trimToNil(rawSettings.darkThemeEvenRowBackground),

      darkThemeBorderColor: trimToNil(rawSettings.darkThemeBorderColor),
      darkThemeBorderHoverColor: trimToNil(rawSettings.darkThemeBorderHoverColor),
      darkThemeBorderActiveColor: trimToNil(rawSettings.darkThemeBorderActiveColor),

      darkThemeOutlineColor: trimToNil(rawSettings.darkThemeOutlineColor),

      darkThemeTextColor: trimToNil(rawSettings.darkThemeTextColor),

      darkThemeMenuBorderColor: trimToNil(rawSettings.darkThemeMenuBorderColor),
      darkThemeMenuBackground: trimToNil(rawSettings.darkThemeMenuBackground),
      darkThemeMenuHoverBackground: trimToNil(rawSettings.darkThemeMenuHoverBackground),
      darkThemeMenuTextColor: trimToNil(rawSettings.darkThemeMenuTextColor),
      darkThemeMenuHoverTextColor: trimToNil(rawSettings.darkThemeMenuHoverTextColor),

      darkThemeSelectAllFocusOverlay: trimToNil(rawSettings.darkThemeSelectAllFocusOverlay),
      darkThemeSelectAllBlurOverlay: trimToNil(rawSettings.darkThemeSelectAllBlurOverlay),
    }
  }

  private async provideRawSettings(): Promise<RawPluginSettings> {
    return (await this.joplinSettings.values([
      "lightTheme",
      "darkTheme",

      "handlePosition",
      "lineWrapping",

      // User style
      "styleFontFamily",
      "styleFontSize",

      "styleMenuFontFamily",
      "styleMenuFontSize",

      "styleDefaultHeaderAlignment",

      // User light theme
      "lightThemeRowBackground",
      "lightThemeHeaderRowBackground",
      "lightThemeOddRowBackground",
      "lightThemeEvenRowBackground",

      "lightThemeBorderColor",
      "lightThemeBorderHoverColor",
      "lightThemeBorderActiveColor",

      "lightThemeOutlineColor",

      "lightThemeTextColor",

      "lightThemeMenuBorderColor",
      "lightThemeMenuBackground",
      "lightThemeMenuHoverBackground",
      "lightThemeMenuTextColor",
      "lightThemeMenuHoverTextColor",

      "lightThemeSelectAllFocusOverlay",
      "lightThemeSelectAllBlurOverlay",

      // User dark theme
      "darkThemeRowBackground",
      "darkThemeHeaderRowBackground",
      "darkThemeOddRowBackground",
      "darkThemeEvenRowBackground",

      "darkThemeBorderColor",
      "darkThemeBorderHoverColor",
      "darkThemeBorderActiveColor",

      "darkThemeOutlineColor",

      "darkThemeTextColor",

      "darkThemeMenuBorderColor",
      "darkThemeMenuBackground",
      "darkThemeMenuHoverBackground",
      "darkThemeMenuTextColor",
      "darkThemeMenuHoverTextColor",

      "darkThemeSelectAllFocusOverlay",
      "darkThemeSelectAllBlurOverlay",
    ] satisfies (keyof PluginSettings)[])) as RawPluginSettings
  }
}

function trimToNil(str: string): string | undefined {
  const trimmed = str.trim()
  return trimmed === "" ? undefined : trimmed
}
