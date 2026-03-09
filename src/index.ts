/**
 * Main entry-point for the Joplin plugin.
 *
 * Joplin imports this file to register the plugin (i.e. importing this file has the side effect
 * of registering the plugin).
 */

import joplin from "api"

import * as JoplinCommands from "#ext/joplin/joplinCommands"

import { EnvironmentProvider } from "#joplinPlugin/environment/environmentProvider"
import { JoplinEnvironment } from "#joplinPlugin/environment/joplinEnvironment"
import { RequestHandler } from "#joplinPlugin/handler/requestHandler"
import * as JoplinPlugin from "#joplinPlugin/joplinPlugin"
import { GlobalSettingsProvider } from "#joplinPlugin/settings/globalSettingsProvider"
import { PluginSettings } from "#joplinPlugin/settings/pluginSettings"
import { PluginSettingSection } from "#joplinPlugin/settings/pluginSettingSection"
import { PluginSettingsProvider } from "#joplinPlugin/settings/pluginSettingsProvider"

import { CmExtensionClient } from "#cmExtensionIpc/cmExtensionClient"
import { CmExtensionRequestHandler } from "#cmExtensionIpc/model/handler"

/**
 * Calls the Code Mirror extension with inter-process communication triggered by `editor.execCommand`.
 *
 * @see callCodeMirrorExtension
 */
const requestHandler: CmExtensionRequestHandler = ((arg) =>
  JoplinCommands.callCodeMirrorExtension(
    joplin.commands,
    JoplinPlugin.name,
    arg,
  )) as CmExtensionRequestHandler

const joplinEnvironment: JoplinEnvironment = {
  versionInfo: async () => joplin.versionInfo(),
}

function registerPlugin(): void {
  void JoplinPlugin.register<PluginSettings>({
    cmExtensionClient: CmExtensionClient.create({ call: requestHandler }),
    contentScript: {
      id: JoplinPlugin.name,
      path: "./contentScriptDefinition.js",
    },
    joplin,
    requestHandler: RequestHandler.create({
      environmentProvider: EnvironmentProvider.create({ joplinEnvironment }),
      pluginSettingsProvider: PluginSettingsProvider.create({ joplinSettings: joplin.settings }),
      globalSettingsProvider: GlobalSettingsProvider.create({
        joplinSettings: joplin.settings,
        joplinEnvironment,
      }),
    }),
    settingSection: PluginSettingSection,
  })
}

registerPlugin()
