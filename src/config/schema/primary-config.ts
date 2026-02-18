import { z } from "zod"

export const PrimaryTasksConfigSchema = z.object({
  /** Absolute or relative storage path override. When set, bypasses global config dir. */
  storage_path: z.string().optional(),
  /** Force task list ID (alternative to env ULTRAWORK_TASK_LIST_ID) */
  task_list_id: z.string().optional(),
  /** Enable Claude Code path compatibility mode */
  claude_code_compat: z.boolean().default(false),
})

export const PrimaryConfigSchema = z.object({
  tasks: PrimaryTasksConfigSchema.optional(),
})

export type PrimaryTasksConfig = z.infer<typeof PrimaryTasksConfigSchema>
export type PrimaryConfig = z.infer<typeof PrimaryConfigSchema>
