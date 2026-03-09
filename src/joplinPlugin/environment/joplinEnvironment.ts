import { VersionInfo } from "api/types"

export interface JoplinEnvironment {
  readonly versionInfo: () => Promise<VersionInfo>
}
