import { getIdentity, getPrimaryDisplayName } from "./identity"

function buildDisplayNames(): Record<string, string> {
  const id = getIdentity()
  return {
    sisyphus: getPrimaryDisplayName(),
    hephaestus: "Hephaestus (Deep Agent)",
    prometheus: "Prometheus (Plan Builder)",
    atlas: "Atlas (Plan Executor)",
    "primary-junior": id.juniorDisplayName,
    metis: "Metis (Plan Consultant)",
    momus: "Momus (Plan Critic)",
    oracle: "oracle",
    librarian: "librarian",
    explore: "explore",
    "multimodal-looker": "multimodal-looker",
  }
}

export const AGENT_DISPLAY_NAMES: Record<string, string> = new Proxy({} as Record<string, string>, {
  get(_target, prop: string) {
    return buildDisplayNames()[prop]
  },
  ownKeys() {
    return Object.keys(buildDisplayNames())
  },
  getOwnPropertyDescriptor(_target, prop: string) {
    const names = buildDisplayNames()
    if (prop in names) {
      return { configurable: true, enumerable: true, value: names[prop] }
    }
    return undefined
  },
  has(_target, prop: string) {
    return prop in buildDisplayNames()
  },
})

export function getAgentDisplayName(configKey: string): string {
  const names = buildDisplayNames()
  const exactMatch = names[configKey]
  if (exactMatch !== undefined) return exactMatch

  const lowerKey = configKey.toLowerCase()
  for (const [k, v] of Object.entries(names)) {
    if (k.toLowerCase() === lowerKey) return v
  }

  return configKey
}

function buildReverseNames(): Record<string, string> {
  const names = buildDisplayNames()
  return Object.fromEntries(
    Object.entries(names).map(([key, displayName]) => [displayName.toLowerCase(), key]),
  )
}

export function getAgentConfigKey(agentName: string): string {
  const reverse = buildReverseNames()
  const lower = agentName.toLowerCase()
  const reversed = reverse[lower]
  if (reversed !== undefined) return reversed
  const names = buildDisplayNames()
  if (names[lower] !== undefined) return lower
  return lower
}