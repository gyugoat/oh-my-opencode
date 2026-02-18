import { getIdentity } from "../identity"

const STATIC_AGENT_NAME_MAP: Record<string, string> = {
  omo: "primary",
  OmO: "primary",
  Sisyphus: "primary",
  sisyphus: "primary",

  "OmO-Plan": "prometheus",
  "omo-plan": "prometheus",
  "Planner-Primary": "prometheus",
  "planner-primary": "prometheus",
  "Prometheus (Planner)": "prometheus",
  prometheus: "prometheus",

  "orchestrator-primary": "atlas",
  Atlas: "atlas",
  atlas: "atlas",

  "plan-consultant": "metis",
  "Metis (Plan Consultant)": "metis",
  metis: "metis",

  "Momus (Plan Reviewer)": "momus",
  momus: "momus",

  "Primary-Junior": "primary-junior",
  "primary-junior": "primary-junior",

  build: "build",
  oracle: "oracle",
  librarian: "librarian",
  explore: "explore",
  "multimodal-looker": "multimodal-looker",
}

function buildAgentNameMap(): Record<string, string> {
  const id = getIdentity()
  const dynamic: Record<string, string> = {}

  if (id.displayName !== "Primary") {
    dynamic[id.displayName] = "primary"
    dynamic[id.displayName.toLowerCase()] = "primary"
    dynamic[id.juniorDisplayName] = "primary-junior"
    dynamic[id.juniorDisplayName.toLowerCase()] = "primary-junior"
  }

  return { ...STATIC_AGENT_NAME_MAP, ...dynamic }
}

export const AGENT_NAME_MAP: Record<string, string> = new Proxy({} as Record<string, string>, {
  get(_target, prop: string) {
    return buildAgentNameMap()[prop]
  },
  ownKeys() {
    return Object.keys(buildAgentNameMap())
  },
  getOwnPropertyDescriptor(_target, prop: string) {
    const map = buildAgentNameMap()
    if (prop in map) {
      return { configurable: true, enumerable: true, value: map[prop] }
    }
    return undefined
  },
  has(_target, prop: string) {
    return prop in buildAgentNameMap()
  },
})

export const BUILTIN_AGENT_NAMES = new Set([
  "primary", // was "Primary"
  "oracle",
  "librarian",
  "explore",
  "multimodal-looker",
  "metis", // was "Metis (Plan Consultant)"
  "momus", // was "Momus (Plan Reviewer)"
  "prometheus", // was "Prometheus (Planner)"
  "atlas", // was "Atlas"
  "build",
])

export function migrateAgentNames(
  agents: Record<string, unknown>
): { migrated: Record<string, unknown>; changed: boolean } {
  const migrated: Record<string, unknown> = {}
  let changed = false

  for (const [key, value] of Object.entries(agents)) {
    const newKey = AGENT_NAME_MAP[key.toLowerCase()] ?? AGENT_NAME_MAP[key] ?? key
    if (newKey !== key) {
      changed = true
    }
    migrated[newKey] = value
  }

  return { migrated, changed }
}
