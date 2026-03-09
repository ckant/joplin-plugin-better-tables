import JoplinSettings from "api/JoplinSettings"

import { nil } from "#ext/stdlib/existence"
import * as Strings from "#ext/stdlib/strings"

import { JoplinEnvironment } from "../environment/joplinEnvironment"
import { GlobalSettings } from "./globalSettings"

const RawSettingNames = [
  "style.editor.fontFamily",
  "style.editor.fontSize",

  "editor.autocompleteMarkup",
  "editor.autoMatchingBraces",
  "editor.spellcheckBeta",
  "editor.mobile.spellcheckEnabled",
] as const satisfies (keyof RawSettings)[]

interface RawSettings {
  /* eslint-disable @typescript-eslint/naming-convention -- Joplin setting names */
  readonly "style.editor.fontFamily": string
  readonly "style.editor.fontSize": number

  readonly "editor.autocompleteMarkup": boolean
  readonly "editor.autoMatchingBraces": boolean // desktop only
  readonly "editor.spellcheckBeta": boolean // desktop only
  readonly "editor.mobile.spellcheckEnabled": boolean // mobile only
  /* eslint-enable @typescript-eslint/naming-convention -- Joplin setting names */
}

const numberFontMapping = new Map([
  ["1", "Menlo"],
  ["2", "Courier New"],
  ["3", "Avenir"],
  ["4", "monospace"],
])

const defaultDesktopFonts = ["'Avenir Next'", "Avenir", "Arial", "sans-serif"]
const defaultMobileFonts = ["sans-serif"]

function resolveRawFontFamilyValue({
  platform,
  value,
}: {
  platform: "desktop" | "mobile"
  value: string
}): string {
  if (platform === "desktop") {
    const fonts = Strings.isEmpty(value.trim())
      ? defaultDesktopFonts
      : [value, ...defaultDesktopFonts]
    return fonts.join(", ")
  } else {
    const actualValue = numberFontMapping.get(value)
    const fonts = nil(actualValue) ? defaultMobileFonts : [actualValue, ...defaultMobileFonts]
    return fonts.join(", ")
  }
}

export interface GlobalSettingsProviderProps {
  readonly joplinSettings: JoplinSettings
  readonly joplinEnvironment: JoplinEnvironment
}

/**
 * Provides plugin settings from {@link joplinSettings}.
 */
export class GlobalSettingsProvider {
  private readonly joplinEnvironment: JoplinEnvironment
  private readonly joplinSettings: JoplinSettings

  async provide(): Promise<GlobalSettings> {
    const platform = (await this.joplinEnvironment.versionInfo()).platform
    const rawSettings = await this.provideRawSettings()
    return {
      editorFontFamily: resolveRawFontFamilyValue({
        platform,
        value: rawSettings["style.editor.fontFamily"],
      }),
      editorFontSizePixels: rawSettings["style.editor.fontSize"],
      editorAutocompleteMarkup: rawSettings["editor.autocompleteMarkup"],
      editorAutoMatchingBraces: platform === "desktop" && rawSettings["editor.autoMatchingBraces"],
      editorSpellcheckEnabled:
        platform === "desktop"
          ? rawSettings["editor.spellcheckBeta"]
          : rawSettings["editor.mobile.spellcheckEnabled"],
    }
  }

  private async provideRawSettings(): Promise<RawSettings> {
    const settings = (await this.joplinSettings.globalValues([...RawSettingNames])) as unknown[]

    return Object.fromEntries(
      settings.map((value, i) => [RawSettingNames[i], value]),
    ) as unknown as RawSettings
  }

  static create(props: GlobalSettingsProviderProps): GlobalSettingsProvider {
    return new GlobalSettingsProvider(props)
  }

  private constructor(props: GlobalSettingsProviderProps) {
    this.joplinSettings = props.joplinSettings
    this.joplinEnvironment = props.joplinEnvironment
  }
}
