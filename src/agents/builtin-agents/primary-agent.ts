import type { AgentConfig } from "@opencode-ai/sdk"
import type { AgentOverrides } from "../types"
import type { CategoriesConfig, CategoryConfig } from "../../config/schema"
import type { AvailableAgent, AvailableCategory, AvailableSkill } from "../dynamic-agent-prompt-builder"
import { AGENT_MODEL_REQUIREMENTS, isAnyFallbackModelAvailable } from "../../shared"
import { applyEnvironmentContext } from "./environment-context"
import { applyOverrides } from "./agent-overrides"
import { applyModelResolution, getFirstFallbackModel } from "./model-resolution"
import { createPrimaryAgent } from "../primary"

export function maybeCreatePrimaryConfig(input: {
  disabledAgents: string[]
  agentOverrides: AgentOverrides
  uiSelectedModel?: string
  availableModels: Set<string>
  systemDefaultModel?: string
  isFirstRunNoCache: boolean
  availableAgents: AvailableAgent[]
  availableSkills: AvailableSkill[]
  availableCategories: AvailableCategory[]
  mergedCategories: Record<string, CategoryConfig>
  directory?: string
  userCategories?: CategoriesConfig
  useTaskSystem: boolean
}): AgentConfig | undefined {
  const {
    disabledAgents,
    agentOverrides,
    uiSelectedModel,
    availableModels,
    systemDefaultModel,
    isFirstRunNoCache,
    availableAgents,
    availableSkills,
    availableCategories,
    mergedCategories,
    directory,
    useTaskSystem,
  } = input

  const primaryOverride = agentOverrides["primary"]
  const primaryRequirement = AGENT_MODEL_REQUIREMENTS["primary"]
  const hasPrimaryExplicitConfig = primaryOverride !== undefined
  const meetsPrimaryAnyModelRequirement =
    !primaryRequirement?.requiresAnyModel ||
    hasPrimaryExplicitConfig ||
    isFirstRunNoCache ||
    isAnyFallbackModelAvailable(primaryRequirement.fallbackChain, availableModels)

  if (disabledAgents.includes("primary") || !meetsPrimaryAnyModelRequirement) return undefined

  let primaryResolution = applyModelResolution({
    uiSelectedModel: primaryOverride?.model ? undefined : uiSelectedModel,
    userModel: primaryOverride?.model,
    requirement: primaryRequirement,
    availableModels,
    systemDefaultModel,
  })

  if (isFirstRunNoCache && !primaryOverride?.model && !uiSelectedModel) {
    primaryResolution = getFirstFallbackModel(primaryRequirement)
  }

  if (!primaryResolution) return undefined
  const { model: primaryModel, variant: primaryResolvedVariant } = primaryResolution

  let primaryConfig = createPrimaryAgent(
    primaryModel,
    availableAgents,
    undefined,
    availableSkills,
    availableCategories,
    useTaskSystem
  )

  if (primaryResolvedVariant) {
    primaryConfig = { ...primaryConfig, variant: primaryResolvedVariant }
  }

  primaryConfig = applyOverrides(primaryConfig, primaryOverride, mergedCategories, directory)
  primaryConfig = applyEnvironmentContext(primaryConfig, directory)

  return primaryConfig
}
