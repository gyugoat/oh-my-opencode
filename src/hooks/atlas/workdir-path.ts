import { getIdentity } from "../../shared/identity"

export function isWorkdirPath(filePath: string): boolean {
  const workDir = getIdentity().workDir
  const escaped = workDir.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  return new RegExp(`${escaped}[/\\\\]`).test(filePath)
}
