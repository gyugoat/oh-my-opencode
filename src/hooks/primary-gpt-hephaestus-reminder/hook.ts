import type { PluginInput } from "@opencode-ai/plugin"
import { getSessionAgent } from "../../features/claude-code-session-state"
import { log, getIdentity } from "../../shared"

const TOAST_TITLE = "Use Hephaestus for GPT Models"

export function createPrimaryGptHephaestusReminderHook(ctx: PluginInput) {
  return {
    "chat.message": async (input: {
      sessionID: string
      agent?: string
      model?: { providerID: string; modelID: string }
    }): Promise<void> => {
      const agentName = (input.agent ?? getSessionAgent(input.sessionID) ?? "").toLowerCase()
      const modelID = input.model?.modelID?.toLowerCase() ?? ""
      const internalKey = getIdentity().internalKey

      if (agentName !== internalKey || !modelID.includes("gpt")) {
        return
      }

      await ctx.client.tui.showToast({
        body: {
          title: TOAST_TITLE,
          message: `${getIdentity().displayName} is using a GPT model. Use Hephaestus and include 'ulw' in your prompt.`,
          variant: "error",
          duration: 5000,
        },
      }).catch((error) => {
        log("[primary-gpt-hephaestus-reminder] Failed to show toast", {
          sessionID: input.sessionID,
          error,
        })
      })
    },
  }
}
