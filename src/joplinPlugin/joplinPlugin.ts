import Joplin from "api/Joplin"
import { ChangeHandler } from "api/JoplinSettings"
import { ContentScriptType, ExtendedSettingSection, MenuItemLocation } from "api/types"

import * as JoplinSettings from "#ext/joplin/joplinSettings"

import { PluginRequestHandler } from "#joplinPluginIpc/model/handler"

import { CmExtensionClient } from "#cmExtensionIpc/cmExtensionClient"

import { RequestHandler } from "./handler/requestHandler"

export const name = "BetterTables"

/**
 * Registers BetterTables Joplin plugin.
 *
 * - Registers {@link settingSection} in {@link joplin#settings}.
 * - Registers Code Mirror {@link contentScript} in {@link joplin#contentScripts}.
 * - Registers Joplin plugin {@link requestHandler} to handle messages from {@link contentScript}.
 * - Registers {@link cmExtensionClient} as change listener for Joplin plugin settings.
 */
export async function register<Settings>({
  cmExtensionClient,
  contentScript,
  joplin,
  requestHandler,
  settingSection,
}: {
  cmExtensionClient: CmExtensionClient
  contentScript: { id: string; path: string }
  joplin: Joplin
  requestHandler: RequestHandler
  settingSection: ExtendedSettingSection<Settings>
}): Promise<void> {
  return await joplin.plugins.register({
    onStart: async () => {
      await JoplinSettings.register(joplin.settings, name, settingSection)
      await joplin.contentScripts.register(
        ContentScriptType.CodeMirrorPlugin,
        contentScript.id,
        contentScript.path,
      )

      await joplin.commands.register({
        name: "BetterTables.insertTable",
        label: "Insert table",
        iconName: "fas fa-table",
        execute: async () => {
          await joplin.commands.execute("editor.execCommand", {
            name: "editor.BetterTables.insertTable",
            args: [],
          })
        },
        enabledCondition: "noteIsMarkdown && !noteIsReadOnly && markdownEditorVisible",
      })
      await joplin.views.menuItems.create(
        "BetterTables.insertTableMenuItem",
        "BetterTables.insertTable",
        MenuItemLocation.Edit,
      )

      await joplin.contentScripts.onMessage(contentScript.id, messageHandler(requestHandler))
      await joplin.settings.onChange(settingsChangeHandler(cmExtensionClient))
    },
  })
}

function messageHandler(requestHandler: RequestHandler): PluginRequestHandler {
  return (request) => requestHandler.handle(request)
}

function settingsChangeHandler(cmExtensionClient: CmExtensionClient): ChangeHandler {
  // Perform a no-op since CM extension is completely re-initialized when settings change
  return () => void (async () => await cmExtensionClient.ping())()
}
