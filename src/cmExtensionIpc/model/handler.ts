import { CmExtensionMessageKind, CmExtensionRequest, CmExtensionResponse } from "../model/base"

/**
 * Handles a {@link CmExtensionRequest} and returns the corresponding {@link CmExtensionResponse}.
 */
export type CmExtensionRequestHandler = <K extends CmExtensionMessageKind>(
  request: CmExtensionRequest<K>,
) => CmExtensionResponse<K>
