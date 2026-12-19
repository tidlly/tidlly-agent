/**
 * Read a TIDLLY_* environment variable. The older TADWEEN_* name is still
 * read as a fallback so setups made before the rename keep working.
 */
export function readEnv(name: string): string | undefined {
  return process.env[`TIDLLY_${name}`] || process.env[`TADWEEN_${name}`] || undefined;
}
