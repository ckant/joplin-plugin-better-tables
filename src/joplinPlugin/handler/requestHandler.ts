import { PluginRequestHandler } from "#joplinPluginIpc/model/handler"
import {
  GetSettingsRequest,
  GetSettingsResponse,
  PingRequest,
  PingResponse,
} from "#joplinPluginIpc/model/messages"

import { EnvironmentProvider } from "../environment/environmentProvider"
import { GlobalSettingsProvider } from "../settings/globalSettingsProvider"
import { PluginSettingsProvider } from "../settings/pluginSettingsProvider"

export interface RequestHandlerProps {
  readonly environmentProvider: EnvironmentProvider
  readonly pluginSettingsProvider: PluginSettingsProvider
  readonly globalSettingsProvider: GlobalSettingsProvider
}

/**
 * Handles requests to the Joplin plugin (through inter-process communication).
 *
 * Returns settings using the {@link pluginSettingsProvider}.
 */
export class RequestHandler {
  private readonly environmentProvider: EnvironmentProvider
  private readonly pluginSettingsProvider: PluginSettingsProvider
  private readonly globalSettingsProvider: GlobalSettingsProvider

  static create(props: RequestHandlerProps): RequestHandler {
    return new RequestHandler(props)
  }

  private constructor(props: RequestHandlerProps) {
    this.environmentProvider = props.environmentProvider
    this.pluginSettingsProvider = props.pluginSettingsProvider
    this.globalSettingsProvider = props.globalSettingsProvider
  }

  /**
   * Handles a Joplin plugin {@link request} and returns a response.
   */
  handle: PluginRequestHandler = (request) => {
    return (this[request.kind] as PluginRequestHandler)(request)
  }

  /**
   * Handles a {@link _pingRequest} and returns a {@link PingResponse}.
   */
  async ping(_pingRequest: PingRequest): Promise<PingResponse> {
    return Promise.resolve(PingResponse.of())
  }

  /**
   * Handles a {@link _getSettingsRequest} and returns a {@link GetSettingsResponse}.
   */
  async getSettings(_getSettingsRequest: GetSettingsRequest): Promise<GetSettingsResponse> {
    const environment = await this.environmentProvider.provide()

    const pluginSettings = await this.pluginSettingsProvider.provide()
    const globalSettings = await this.globalSettingsProvider.provide()
    const settings = { ...pluginSettings, ...globalSettings }

    return GetSettingsResponse.of(environment, settings)
  }
}
