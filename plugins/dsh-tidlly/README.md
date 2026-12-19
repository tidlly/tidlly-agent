# dsh-tidlly

[![npm](https://img.shields.io/npm/v/dsh-tidlly)](https://www.npmjs.com/package/dsh-tidlly)

**npm:** [`dsh-tidlly`](https://www.npmjs.com/package/dsh-tidlly) ·
**source:** [tidlly/tidlly-agent](https://github.com/tidlly/tidlly-agent/tree/tadween/plugins/dsh-tidlly)

[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (`dsh`) plugin for
[Tidlly](https://tidlly.com), the social media scheduler by Xerk LLC (based on the open-source Postiz). It connects the agent
to the Tidlly MCP server so it can list your connected channels, fetch each platform's
posting rules, and schedule, draft, or publish posts across 28+ platforms (X, LinkedIn,
Instagram, Facebook, Threads, TikTok, YouTube, Reddit, Pinterest, Bluesky, Mastodon,
Discord, Slack, Telegram, and more).

## Install

From the repository:

```bash
dsh plugin --profile web add "github:tidlly/tidlly-agent#path:/plugins/dsh-tidlly"
```

Or from npm:

```bash
dsh plugin --profile web add dsh-tidlly
```

Then give it a Tidlly API key. Copy it from **Tidlly → Settings → API & MCP**
and export it before starting dsh, or put it in `$DSH_HOME/.env`:

```bash
export TIDLLY_API_KEY=your-api-key
dsh web
```

Restart the profile after installing. Ask the agent *"List my connected social media
accounts"* to verify the connection.

## What you get

The bundle mounts two rows:

| Row | Package | Role |
|---|---|---|
| `tidlly` | `dsh-tidlly` (this package) | Reads the API key, exposes `ctx.tidlly` (`url`, `headers`), and registers the `tidlly` skill that teaches the agent the posting workflow and the HTML content rules. |
| `mcp-tidlly` | `@deepseek-ai/dsh-mcp-client` (shipped with dsh) | Connects to `https://app.tidlly.com/mcp` over streamable HTTP with a `Bearer` header and registers the server's tools. |

The model sees the Tidlly MCP tools under the `mcp__tidlly__` namespace:

| Tool | What it does |
|---|---|
| `mcp__tidlly__integrationList` | List connected channels (optionally filtered by group) |
| `mcp__tidlly__groupList` | List customer groups |
| `mcp__tidlly__integrationSchema` | Posting rules, character limits, and required settings for a platform |
| `mcp__tidlly__triggerTool` | Platform helpers (list Discord channels, search subreddits, list LinkedIn pages) |
| `mcp__tidlly__schedulePostTool` | Schedule, draft, or immediately publish posts |
| `mcp__tidlly__postsListTool` | List posts scheduled between two dates |
| `mcp__tidlly__postSettingsTool` | Update settings of an unpublished post |
| `mcp__tidlly__generateImageTool` | Generate an image for a post |
| `mcp__tidlly__generateVideoOptions` / `videoFunctionTool` / `generateVideoTool` | Video generation options and generation |

The tool list comes from the server at connect time, so new Tidlly tools appear without a
plugin update. See the [Tidlly MCP tools reference](https://tidlly.com/ai-agent).

## Configuration

Override the `tidlly` row in your profile's `cordis.patch.yml` (`$DSH_HOME/profiles/web/cordis.patch.yml`).
A bare `id:` configures the existing row:

```yaml
- id: tidlly
  config:
    apiKeyEnv: TIDLLY_API_KEY          # env var that holds the key (default)
    baseUrl: https://app.tidlly.com    # self-hosted: https://your-tidlly-server.com
    skill: true                        # register the `tidlly` workflow skill
```

| Field | Default | Description |
|---|---|---|
| `apiKeyEnv` | `TIDLLY_API_KEY` | Environment variable read at boot for the API key. |
| `apiKey` | `''` | Inline key. Prefer the env var; this exists for patch-level overrides. |
| `baseUrl` | `https://app.tidlly.com` | Tidlly host. The MCP endpoint is `<baseUrl>/mcp`. Self-hosted instances point this at their backend. |
| `skill` | `true` | Register the `tidlly` skill on `ctx.skills`. |

Without a key the `tidlly` row logs a warning naming the variable to set, and the
`mcp-tidlly` row registers no tools. dsh keeps booting.

## Self-hosted Tidlly

The MCP server is part of the Tidlly backend and listens at `/mcp` (Bearer auth). Point
`baseUrl` at your backend and make sure your reverse proxy forwards `/mcp` with streaming
HTTP enabled. See [Reverse Proxies](https://github.com/tidlly/tidlly#readme).

## Development

```bash
cd plugins/dsh-tidlly
pnpm install
pnpm test
```

Link a local checkout into a profile:

```bash
dsh plugin --profile web add /absolute/path/to/tidlly-agent/plugins/dsh-tidlly
```

## Related

- [Tidlly CLI](https://github.com/tidlly/tidlly-agent): the `tidlly` command-line tool and the Claude Code / Cursor / Grok plugins in this repository.
- [Tidlly for AI agents (MCP)](https://tidlly.com/ai-agent)

## Credits and license

Based on [`dsh-postiz`](https://github.com/gitroomhq/postiz-agent/tree/main/plugins/dsh-postiz) by gitroomhq (Nevo David).
AGPL-3.0, same as the rest of this repository.
