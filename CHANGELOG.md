# Changelog

All notable changes to the Tadween CLI will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

- Tadween is now Tidlly, and everything carries the new name. None of the old packages were published to npm.
  - npm packages: `tidlly` (was `tadween`) and `dsh-tidlly` (was `dsh-tadween`, now in `plugins/dsh-tidlly`).
  - Command: `tidlly`. Environment variables: `TIDLLY_API_KEY`, `TIDLLY_API_URL`, `TIDLLY_AUTH_SERVER`.
  - Credentials: `~/.tidlly/credentials.json`.
  - Skill, plugin and MCP server name: `tidlly`, so tools are `mcp__tidlly__*`. The Claude Code install is `tidlly@tidlly-agent`.
  - DeepSeek Harness bundle: patch file `tidlly.cordis.yml` with rows `tidlly` and `mcp-tidlly`.
- Defaults point to the new hosts: API `https://app.tidlly.com/api`, MCP `https://app.tidlly.com`, `auth:login` server `https://cli-auth.tidlly.com`.
- Links point to https://tidlly.com, https://app.tidlly.com and https://github.com/tidlly/tidlly-agent. The logo is the Tidlly mark.
- Install instructions build the CLI from source, because `tidlly` and `dsh-tidlly` are not on npm.

### Compatibility

- The CLI, the auth server and `dsh-tidlly` still read the old `TADWEEN_*` variables when the `TIDLLY_*` ones are not set.
- The CLI reads `~/.tadween/credentials.json` when `~/.tidlly/credentials.json` does not exist, and `auth:logout` removes both.

## [1.0.0] - 2026-10-13

First release as `tadween`, based on the Postiz CLI 2.0.20 ([gitroomhq/postiz-agent](https://github.com/gitroomhq/postiz-agent), AGPL-3.0).

### Changed
- Package and command renamed to `tadween`; skill renamed to `tadween` (`npx skills add xerk/tadween-agent`).
- Environment variables are `TADWEEN_API_KEY`, `TADWEEN_API_URL` and `TADWEEN_AUTH_SERVER`. The default API URL is `https://studio.tadween.app/api`.
- OAuth credentials are stored in `~/.tadween/credentials.json`; `auth:login` defaults to `https://cli-auth.tadween.app`.
- Claude Code, Cursor, Grok Build and Gemini CLI manifests and the DeepSeek Harness bundle (`dsh-tadween`) point at the Tadween MCP server (`https://studio.tadween.app/mcp-oauth-dynamic`, `/mcp` with a key).

### Removed
- The agent-media recommendation in the help text and the skill.

## Upstream history (Postiz CLI)

The entries below are the Postiz CLI's own history, unchanged.

### [2.0.20] - 2026-10-08

#### Added
- `media:list` - List media already uploaded to the media library via `GET /public/v1/media` (newest first, 18 per page, `--search` by original file name, `--page`), so existing uploads can be reused without uploading again.

### [2.0.19] - 2026-09-21

#### Added
- `clipping:create <url>` - Turn a long YouTube video into short vertical clips with burned-in captions via `POST /public/v1/clipping` (`--clips` 1-10, `--fit blur|crop`, `--integrations` to draft every clip on the given channels).
- `clipping:status <id>` - Get a clipping's progress and its clips (hosted video URL, title, post text) via `GET /public/v1/clipping/:id`.
- `clipping:list` - List previous clippings via `GET /public/v1/clipping` (`--page`, 20 per page).

### [2.0.18] - 2026-09-11

#### Added
- Gemini CLI extension: a root `gemini-extension.json` so the repo installs with `gemini extensions install https://github.com/gitroomhq/postiz-agent`. It exposes the `postiz` skill from `skills/postiz` and declares the hosted Postiz MCP server (`https://mcp.postiz.com/mcp-oauth-dynamic`, OAuth on first connect via Gemini CLI's automatic OAuth discovery). The repo carries the `gemini-cli-extension` topic, so the [Gemini CLI extensions gallery](https://geminicli.com/extensions/browse/) indexes it from the latest tag.
- DeepSeek Harness plugin: `plugins/dsh-postiz` is an installable `dsh` bundle (`dsh plugin --profile web add dsh-postiz`). It mounts one `@deepseek-ai/dsh-mcp-client` row pointed at the hosted Postiz MCP server (`https://mcp.postiz.com/mcp`, Bearer auth from `POSTIZ_API_KEY`) and registers a `postiz` skill describing the integrationList → integrationSchema → schedulePostTool workflow. Self-hosted instances override `baseUrl` on the `postiz` row. Listed on [awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin); the repo now carries the `dsh-plugin` topic.

### [2.0.17] - 2026-09-01

#### Added
- Grok Build plugin support: `.grok-plugin/plugin.json` and `.grok-plugin/marketplace.json` (validated with xAI's `validate-catalog.py`). The Grok manifest also declares the hosted Postiz MCP server (`https://mcp.postiz.com/mcp-oauth-dynamic`, OAuth on first connect) via its `mcpServers` field. The Claude Code and Cursor plugins stay skill/CLI-only — there is intentionally no root `.mcp.json`, so installing those plugins never registers a second Postiz MCP server next to an existing connector.

### [2.0.16] - 2026-09-01

#### Added
- Cursor plugin support: `.cursor-plugin/plugin.json` and `.cursor-plugin/marketplace.json` so the repo installs as a [Cursor plugin](https://cursor.com/docs/reference/plugins) alongside the existing Claude Code plugin. `skills/postiz/SKILL.md` is now a real file instead of a symlink, regenerated from the root `SKILL.md` by a GitHub Action on every published release (or `pnpm sync-skill` locally).
- `posts:settings` - Update a post's provider settings via `PUT /public/v1/posts/:id/settings` (merged — only the keys you pass change; unpublished DRAFT/QUEUE posts only).

#### Changed
- `posts:list` responses now include each post's current `settings`.

### [1.0.0] - 2026-02-13

#### Added
- Initial release of Postiz CLI
- `posts:create` - Create new social media posts
- `posts:list` - List all posts with pagination and search
- `posts:delete` - Delete posts by ID
- `integrations:list` - List connected social media integrations
- `upload` - Upload media files (images)
- Environment variable configuration (POSTIZ_API_KEY, POSTIZ_API_URL)
- Comprehensive help documentation
- Example scripts for basic usage and AI agent integration
- SKILL.md for AI agent usage patterns

### Features
- Command-line interface for Postiz API
- Support for scheduled posts
- Multi-platform posting via integrations
- Media upload functionality
- User-friendly error messages with emojis
- JSON output for programmatic parsing
- Comprehensive examples for AI agents
