import { z } from "zod"

export const PrimaryAgentConfigSchema = z.object({
  disabled: z.boolean().optional(),
  default_builder_enabled: z.boolean().optional(),
  planner_enabled: z.boolean().optional(),
  replace_plan: z.boolean().optional(),
})

export type PrimaryAgentConfig = z.infer<typeof PrimaryAgentConfigSchema>
