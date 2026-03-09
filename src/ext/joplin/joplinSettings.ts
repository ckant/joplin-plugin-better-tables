import ActualJoplinSettings from "api/JoplinSettings"
import { ExtendedSettingSection } from "api/types"

import * as Objects from "#ext/stdlib/objects"

/**
 * Registers a setting {@link section} named {@link name} in the {@link joplinSettings}.
 *
 * This is a slightly cleaner way to register a {@link SettingSection}
 * along with its associated {@link SettingItem}s.
 * The two combine into a single {@link ExtendedSettingSection} and register together.
 */
export async function register<T>(
  joplinSettings: ActualJoplinSettings,
  name: string,
  section: ExtendedSettingSection<T>,
): Promise<void> {
  // Remove the merged settings
  await joplinSettings.registerSection(name, Objects.deleteKey(section, "settings"))

  // Add back the missing `section` tag that associates each setting with its section
  await joplinSettings.registerSettings(
    Objects.map(section.settings, (setting) => ({ ...setting, section: name })),
  )
}
