import { join } from "node:path";
import { OPENCODE_STORAGE } from "../../shared";
import { getIdentity } from "../../shared/identity";
export const RULES_INJECTOR_STORAGE = join(OPENCODE_STORAGE, "rules-injector");

export const PROJECT_MARKERS = [
  ".git",
  "pyproject.toml",
  "package.json",
  "Cargo.toml",
  "go.mod",
  ".venv",
];

export function getProjectRuleSubdirs(): [string, string][] {
  return [
    [".github", "instructions"],
    [".cursor", "rules"],
    [".claude", "rules"],
    [getIdentity().workDir, "rules"],
  ]
}

/** @deprecated Use getProjectRuleSubdirs() instead */
export const PROJECT_RULE_SUBDIRS = getProjectRuleSubdirs();

export const PROJECT_RULE_FILES: string[] = [
  ".github/copilot-instructions.md",
];

export const GITHUB_INSTRUCTIONS_PATTERN = /\.instructions\.md$/;

export const USER_RULE_DIR = ".claude/rules";

export const RULE_EXTENSIONS = [".md", ".mdc"];
