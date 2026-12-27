import { it, expect, vi, afterEach } from 'vitest'
import { localCache, published } from '../../server/cache'
import { verifyAccess } from '../../server/auth'
afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

it('shares only published content, rotates releases, expires and separates origins', async () => {
  vi.useFakeTimers()
  const cache = localCache()
  const load = vi.fn(async () => ({ lessons: [], problems: [] }))
  const read = (release: string, site = 'https://test.example') =>
    published(cache, site, release, 'topics/doira', load)
  expect((await read('a')).status).toBe('MISS')
  expect((await read('a', 'https://test.example/path?irrelevant=value')).status).toBe('HIT')
  expect((await read('b')).status).toBe('MISS')
  expect((await read('b', 'https://preview.example')).status).toBe('MISS')
  vi.advanceTimersByTime(901000)
  expect((await read('b')).status).toBe('MISS')
  expect(load).toHaveBeenCalledTimes(4)
})
it('bypasses unavailable cache and leaves failed loads uncached', async () => {
  const store = localCache()
  const load = vi.fn(async () => [])
  const read = () => published(store, 'https://test.example', 'a', 'catalog', load)
  load.mockRejectedValueOnce(Error('unavailable'))
  await expect(read()).rejects.toThrow('unavailable')
  expect((await read()).status).toBe('MISS')
  vi.spyOn(console, 'warn').mockImplementation(() => {})
  vi.spyOn(store, 'read').mockRejectedValueOnce(Error())
  vi.spyOn(store, 'write').mockImplementationOnce(() => {
    throw Error()
  })
  expect((await read()).value).toEqual([])
})

it('verifies signed Supabase access tokens with one key fetch across requests', async () => {
  const url = 'https://test-auth.supabase.co'
  const pair = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, [
    'sign',
    'verify',
  ])
  const key = {
    ...(await crypto.subtle.exportKey('jwk', pair.publicKey)),
    kid: 'local-test',
    alg: 'ES256',
    use: 'sig',
  }
  const fetchKeys = vi.fn(async () => Response.json({ keys: [key] }))
  vi.stubGlobal('fetch', fetchKeys)
  const sub = crypto.randomUUID()
  const encode = (data: unknown) => Buffer.from(JSON.stringify(data)).toString('base64url')
  async function sign(fields: Record<string, unknown> = {}) {
    const claims = {
      sub,
      iss: url + '/auth/v1',
      role: 'authenticated',
      aud: 'authenticated',
      exp: Math.floor(Date.now() / 1000) + 120,
      ...fields,
    }
    const data = encode({ alg: key.alg, kid: key.kid, typ: 'JWT' }) + '.' + encode(claims)
    const signature = await crypto.subtle.sign(
      { name: 'ECDSA', hash: 'SHA-256' },
      pair.privateKey,
      new TextEncoder().encode(data),
    )
    return data + '.' + Buffer.from(signature).toString('base64url')
  }
  const verify = (token: string) => verifyAccess(url, 'local-test-publishable-key', token)
  const valid = await sign()
  expect(await verify(valid)).toBe(sub)
  expect(await verify(valid)).toBe(sub)
  await expect(verify(await sign({ iss: 'https://other.example/auth/v1' }))).rejects.toMatchObject({
    status: 401,
  })
  await expect(verify(await sign({ exp: 1 }))).rejects.toMatchObject({ status: 401 })
  await expect(verify(await sign({ role: 'anon' }))).rejects.toMatchObject({ status: 401 })
  expect(fetchKeys).toHaveBeenCalledTimes(1)
})
