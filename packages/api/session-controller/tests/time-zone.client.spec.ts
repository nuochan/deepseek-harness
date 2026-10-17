import { afterEach, describe, expect, it, vi } from 'vitest'
import { resolvedClientTimeZone } from '../src/client/time-zone.ts'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('Session Controller browser time zone', () => {
  it('returns the runtime-resolved zone', () => {
    expect(resolvedClientTimeZone()).toBe(
      new Intl.DateTimeFormat().resolvedOptions().timeZone,
    )
  })

  it.each([undefined, ''])('reports no zone when the runtime exposes none %#', (timeZone) => {
    const options = new Intl.DateTimeFormat().resolvedOptions()
    vi.spyOn(Intl.DateTimeFormat.prototype, 'resolvedOptions').mockReturnValue({
      ...options,
      timeZone: timeZone as string,
    })

    expect(resolvedClientTimeZone()).toBeUndefined()
  })
})
