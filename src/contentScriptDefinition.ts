/**
 * Bootstrap for defining the Code Mirror content script.
 *
 * This exists in the top-level `src` directory because content script assets
 * must either be in the content script's directory or a subdirectory.
 *
 * However, the content script is in `./contentScript` and the assets are in `./cmExtension`.
 * These two separate directories exist to (physically) decouple the standalone Code Mirror extension
 * from the Joplin content script.
 *
 * This file bridges the content script with the relative references to the CM extension assets.
 */

import { CmContentScriptDefinition, PostMessageHandler } from "api/types"

import { Retrier } from "#ext/stdlib/retrier"

import { JoplinPluginClient } from "#joplinPluginIpc/joplinPluginClient"
import { GetSettingsResponse } from "#joplinPluginIpc/model/messages"
import { Environment, Settings } from "#joplinPluginIpc/model/types"

import { ContentScript } from "#contentScript/contentScript"

import * as BetterTables from "#cmExtension/betterTables"
import { Config } from "#cmExtension/model/config"

/**
 * Calls the Joplin plugin with inter-process communication via {@link postMessage}.
 *
 * {@link https://joplinapp.org/api/references/plugin_api/enums/contentscripttype.html#codemirrorplugin}.
 */
async function getSettings(postMessage: PostMessageHandler): Promise<GetSettingsResponse> {
  const retrier = Retrier.create({ window })
  const client = JoplinPluginClient.create({ call: postMessage, retrier })
  return await client.getSettings()
}

function toConfig(environment: Environment, settings: Settings): Config {
  return {
    platform: environment.platform,
    editorFontFamily: settings.editorFontFamily,
    editorFontSizePixels: settings.editorFontSizePixels,
    editorAutocompleteMarkup: settings.editorAutocompleteMarkup,
    editorAutoMatchingBraces: settings.editorAutoMatchingBraces,
    editorSpellcheckEnabled: settings.editorSpellcheckEnabled,

    lightTheme: settings.lightTheme,
    darkTheme: settings.darkTheme,

    handlePosition: settings.handlePosition,
    lineWrapping: settings.lineWrapping,

    userStyle: {
      "--tbl-style-font-family": settings.styleFontFamily,
      "--tbl-style-font-size": settings.styleFontSize,

      "--tbl-style-menu-font-family": settings.styleMenuFontFamily,
      "--tbl-style-menu-font-size": settings.styleMenuFontSize,

      "--tbl-style-default-header-alignment": settings.styleDefaultHeaderAlignment,
    },

    userLightTheme: {
      "--tbl-theme-row-background": settings.lightThemeRowBackground,
      "--tbl-theme-header-row-background": settings.lightThemeHeaderRowBackground,
      "--tbl-theme-even-row-background": settings.lightThemeEvenRowBackground,
      "--tbl-theme-odd-row-background": settings.lightThemeOddRowBackground,

      "--tbl-theme-border-color": settings.lightThemeBorderColor,
      "--tbl-theme-border-hover-color": settings.lightThemeBorderHoverColor,
      "--tbl-theme-border-active-color": settings.lightThemeBorderActiveColor,

      "--tbl-theme-outline-color": settings.lightThemeOutlineColor,

      "--tbl-theme-text-color": settings.lightThemeTextColor,

      "--tbl-theme-menu-border-color": settings.lightThemeMenuBorderColor,
      "--tbl-theme-menu-background": settings.lightThemeMenuBackground,
      "--tbl-theme-menu-hover-background": settings.lightThemeMenuHoverBackground,
      "--tbl-theme-menu-text-color": settings.lightThemeMenuTextColor,
      "--tbl-theme-menu-hover-text-color": settings.lightThemeMenuHoverTextColor,

      "--tbl-theme-select-all-focus-overlay": settings.lightThemeSelectAllFocusOverlay,
      "--tbl-theme-select-all-blur-overlay": settings.lightThemeSelectAllBlurOverlay,
    },
    userDarkTheme: {
      "--tbl-theme-row-background": settings.darkThemeRowBackground,
      "--tbl-theme-header-row-background": settings.darkThemeHeaderRowBackground,
      "--tbl-theme-even-row-background": settings.darkThemeEvenRowBackground,
      "--tbl-theme-odd-row-background": settings.darkThemeOddRowBackground,

      "--tbl-theme-border-color": settings.darkThemeBorderColor,
      "--tbl-theme-border-hover-color": settings.darkThemeBorderHoverColor,
      "--tbl-theme-border-active-color": settings.darkThemeBorderActiveColor,

      "--tbl-theme-outline-color": settings.darkThemeOutlineColor,

      "--tbl-theme-text-color": settings.darkThemeTextColor,

      "--tbl-theme-menu-border-color": settings.darkThemeMenuBorderColor,
      "--tbl-theme-menu-background": settings.darkThemeMenuBackground,
      "--tbl-theme-menu-hover-background": settings.darkThemeMenuHoverBackground,
      "--tbl-theme-menu-text-color": settings.darkThemeMenuTextColor,
      "--tbl-theme-menu-hover-text-color": settings.darkThemeMenuHoverTextColor,

      "--tbl-theme-select-all-focus-overlay": settings.darkThemeSelectAllFocusOverlay,
      "--tbl-theme-select-all-blur-overlay": settings.darkThemeSelectAllBlurOverlay,
    },
  }
}

const contentScriptDefinition: CmContentScriptDefinition = (contentScriptContext) => {
  return ContentScript.create({
    createExtension: async (codeMirror) => {
      const { environment, settings } = await getSettings(contentScriptContext.postMessage)

      codeMirror.registerCommand("editor.BetterTables.insertTable", () =>
        BetterTables.insertTable(codeMirror.cm6),
      )

      codeMirror.addExtension([
        BetterTables.extension(toConfig(environment, settings)),
        codeMirror.joplinExtensions.completionSource(BetterTables.completionSource),
      ])
    },
  })
}

// noinspection JSUnusedGlobalSymbols -- Used by Joplin
/**
 * {@link https://joplinapp.org/api/references/plugin_api/enums/contentscripttype.html#codemirrorplugin}.
 */
export default contentScriptDefinition
