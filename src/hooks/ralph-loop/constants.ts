import { getIdentity } from "../../shared/identity"

export const HOOK_NAME = "ralph-loop"
export function getDefaultStateFile(): string {
  return `${getIdentity().workDir}/ralph-loop.local.md`
}
export const DEFAULT_STATE_FILE = ".opencode-work/ralph-loop.local.md"
export const COMPLETION_TAG_PATTERN = /<promise>(.*?)<\/promise>/is
export const DEFAULT_MAX_ITERATIONS = 100
export const DEFAULT_COMPLETION_PROMISE = "DONE"
