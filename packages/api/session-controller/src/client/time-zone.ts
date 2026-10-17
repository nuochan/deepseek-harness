/** Browser-owned time-zone sampling for one prompt RPC. */

/**
 * Resolve the current browser IANA zone for one outbound operation.
 * The runtime exposes no zone when its ICU data cannot name the OS zone, for
 * example an OS zone introduced after the bundled ICU data was built; the
 * prompt then carries no zone and the Host applies its unavailable-zone policy.
 * @returns The browser-provided canonical zone, or `undefined` when the runtime exposes none.
 */
export function resolvedClientTimeZone(): string | undefined {
  const timeZone = new Intl.DateTimeFormat().resolvedOptions().timeZone
  return typeof timeZone === 'string' && timeZone.length > 0 ? timeZone : undefined
}
