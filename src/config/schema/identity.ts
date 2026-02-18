import { z } from "zod"

export const IdentityConfigSchema = z.object({
  displayName: z.string().optional(),
  displaySuffix: z.string().optional(),
  juniorDisplayName: z.string().optional(),
  emoji: z.string().optional(),
  workDir: z.string().optional(),
  email: z.string().optional(),
})

export type IdentityConfig = z.infer<typeof IdentityConfigSchema>
