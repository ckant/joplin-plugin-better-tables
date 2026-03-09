import { Environment } from "./environment"
import { JoplinEnvironment } from "./joplinEnvironment"

export interface EnvironmentProviderProps {
  readonly joplinEnvironment: JoplinEnvironment
}

export class EnvironmentProvider {
  private readonly joplinEnvironment: JoplinEnvironment

  async provide(): Promise<Environment> {
    return { platform: (await this.joplinEnvironment.versionInfo()).platform }
  }

  static create(props: EnvironmentProviderProps): EnvironmentProvider {
    return new EnvironmentProvider(props)
  }

  private constructor(props: EnvironmentProviderProps) {
    this.joplinEnvironment = props.joplinEnvironment
  }
}
