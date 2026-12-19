/**
 * dsh-tidlly provider plugin.
 *
 * Provides the `tidlly` service so the bundle's tidlly.cordis.yml can point one
 * `@deepseek-ai/dsh-mcp-client` row at the Tidlly MCP server without putting
 * the API key in configuration: the mcp-client row injects `tidlly` and reads
 * `ctx.tidlly.url` / `ctx.tidlly.headers` in its `!!js` config.
 *
 * It also registers the `tidlly` skill on `ctx.skills` (when a skills service
 * is mounted) so the agent knows the integrationList → integrationSchema →
 * schedulePostTool workflow and the HTML content rules.
 *
 * Named exports only (no default export): a stray default export makes the
 * Loader collapse the namespace and drop `inject`/`apply`.
 */
import z from '@deepseek-ai/schemastery'
import { SKILL_CONTENT, SKILL_DESCRIPTION, SKILL_NAME } from './skill.js'

/** Stable Cordis plugin name. */
export const name = 'dsh-tidlly'

/** Service provided by this plugin and injected by the mcp-client row. */
export const TIDLLY_SERVICE = 'tidlly'

/** Default Tidlly host; self-hosted instances override `baseUrl`. */
export const DEFAULT_BASE_URL = 'https://app.tidlly.com'

export const Config = z.object({
  /** Environment variable that holds the Tidlly API key. */
  apiKeyEnv: z.string().default('TIDLLY_API_KEY'),
  /** Inline API key. Prefer `apiKeyEnv`; this exists for patch-level overrides. */
  apiKey: z.string().role('secret').default(''),
  /** Tidlly host. The MCP endpoint is `<baseUrl>/mcp`. */
  baseUrl: z.string().default(DEFAULT_BASE_URL),
  /** Register the `tidlly` workflow skill on `ctx.skills`. */
  skill: z.boolean().default(true),
})

/**
 * Resolve the connection values from config and environment.
 *
 * @param {object} config - validated plugin config.
 * @param {Record<string, string | undefined>} env - environment to read the key from.
 * @returns {{ url: string, headers: Record<string, string>, configured: boolean, source: string }}
 */
export function resolveConnection(config, env = process.env) {
  const base = String(config?.baseUrl || DEFAULT_BASE_URL).replace(/\/+$/, '')
  const url = base.endsWith('/mcp') ? base : `${base}/mcp`
  let envName = String(config?.apiKeyEnv || 'TIDLLY_API_KEY')
  // Setups made before the rename still use TADWEEN_API_KEY.
  if (envName === 'TIDLLY_API_KEY' && !String(env[envName] || '').trim() && String(env.TADWEEN_API_KEY || '').trim()) {
    envName = 'TADWEEN_API_KEY'
  }
  const inline = String(config?.apiKey || '').trim()
  const fromEnv = String(env[envName] || '').trim()
  const key = inline || fromEnv
  const source = inline ? 'config.apiKey' : fromEnv ? `env.${envName}` : 'none'
  return {
    url,
    headers: key ? { Authorization: `Bearer ${key}` } : {},
    configured: key.length > 0,
    source,
  }
}

/**
 * @param {object} ctx - plugin context.
 * @param {object} config - validated plugin config.
 */
export function apply(ctx, config) {
  const cfg = Config(config ?? {})
  const conn = resolveConnection(cfg)
  const log = ctx.logger ?? console

  if (conn.configured) {
    log.info?.(`dsh-tidlly: Tidlly MCP endpoint ${conn.url} (key from ${conn.source})`)
  } else {
    log.warn?.(
      `dsh-tidlly: no Tidlly API key found. Set ${cfg.apiKeyEnv} (Tidlly → Settings → API & MCP) ` +
        `or \`apiKey\` on the \`tidlly\` row; the mcp-tidlly row will connect to ${conn.url} without credentials and register no tools.`,
    )
  }

  // Plain, unfrozen values on purpose: the mcp-client row validates the
  // interpolated `headers` with schemastery, which rejects frozen objects.
  // The getter hands every evaluation its own copy.
  ctx.provide(TIDLLY_SERVICE, {
    url: conn.url,
    get headers() {
      return { ...conn.headers }
    },
    configured: conn.configured,
  })

  if (cfg.skill) {
    ctx.inject(['skills'], (sctx) => {
      if (typeof sctx.skills?.register !== 'function') return
      sctx.skills.register({
        name: SKILL_NAME,
        description: SKILL_DESCRIPTION,
        content: SKILL_CONTENT,
        source: 'runtime',
        invocation: { modelInvocable: true, userInvocable: true },
      })
    })
  }
}
