/**
 * Configurable agent identity system.
 *
 * The internal key always remains "primary" for backward compatibility
 * with OpenCode's agent registration. Only the display layer changes.
 *
 * Configure via oh-my-opencode.json:
 * ```json
 * {
 *   "identity": {
 *     "displayName": "Winter",
 *     "emoji": "🌨️",
 *     "workDir": ".winter",
 *     "juniorDisplayName": "Winter-Junior",
 *     "email": "agent@openclawlabs.ai"
 *   }
 * }
 * ```
 */

export interface PrimaryAgentIdentity {
  /** Always "primary" — never change this. OpenCode uses it internally. */
  readonly internalKey: "primary"
  /** Display name shown in UI/API (e.g., "Winter", "Frost") */
  displayName: string
  /** Display suffix for UI (e.g., "(Ultraworker)", "(Deep Agent)") */
  displaySuffix: string
  /** Junior agent display name (e.g., "Winter-Junior") */
  juniorDisplayName: string
  /** Emoji for branding (e.g., "🌨️", "🧊") */
  emoji: string
  /** Working directory name (e.g., ".winter", ".frost") — the dot-prefixed dir */
  workDir: string
  /** Git co-author email */
  email: string
}

const DEFAULT_IDENTITY: PrimaryAgentIdentity = {
  internalKey: "primary",
  displayName: "Primary",
  displaySuffix: "(Ultraworker)",
  juniorDisplayName: "Primary-Junior",
  emoji: "",
  workDir: ".opencode-work",
  email: "agent@openclawlabs.ai",
}

let _identity: PrimaryAgentIdentity = { ...DEFAULT_IDENTITY }

/**
 * Initialize identity from oh-my-opencode.json config.
 * Called once during plugin startup.
 */
export function initIdentity(config?: IdentityConfig): void {
  if (!config) {
    _identity = { ...DEFAULT_IDENTITY }
    return
  }

  _identity = {
    internalKey: "primary", // Never changes
    displayName: config.displayName ?? DEFAULT_IDENTITY.displayName,
    displaySuffix: config.displaySuffix ?? DEFAULT_IDENTITY.displaySuffix,
    juniorDisplayName:
      config.juniorDisplayName ??
      (config.displayName ? `${config.displayName}-Junior` : DEFAULT_IDENTITY.juniorDisplayName),
    emoji: config.emoji ?? DEFAULT_IDENTITY.emoji,
    workDir: config.workDir ?? DEFAULT_IDENTITY.workDir,
    email: config.email ?? DEFAULT_IDENTITY.email,
  }
}

/**
 * Get the current agent identity. Always returns a valid identity.
 */
export function getIdentity(): Readonly<PrimaryAgentIdentity> {
  return _identity
}

/**
 * Get the full display name with suffix (e.g., "Winter (Ultraworker)")
 */
export function getPrimaryDisplayName(): string {
  const id = _identity
  return id.displaySuffix ? `${id.displayName} ${id.displaySuffix}` : id.displayName
}

/**
 * Config shape for the "identity" key in oh-my-opencode.json
 */
export interface IdentityConfig {
  displayName?: string
  displaySuffix?: string
  juniorDisplayName?: string
  emoji?: string
  workDir?: string
  email?: string
}
