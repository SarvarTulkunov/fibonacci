import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'
import { randomBytes } from 'node:crypto'
import { loadEnvFile } from 'node:process'
if (existsSync('.env')) loadEnvFile()
if (process.env.DATABASE_URL && !process.argv.includes('--stop'))
  throw Error(
    'DATABASE_URL is configured. Use npm run db:setup for that database, or unset it for local development.',
  )

const root = resolve('.local')
const data = resolve(root, 'pgdata')
const run = (bin, args) => execFileSync(bin, args, { stdio: 'inherit', windowsHide: true })
if (process.argv.includes('--stop')) {
  run('pg_ctl', ['-D', data, '-m', 'fast', '-w', 'stop'])
} else {
  mkdirSync(root, { recursive: true })
  const file = resolve(root, 'postgres.url')
  if (!existsSync(file))
    writeFileSync(
      file,
      'postgres://fibonacci:' + randomBytes(32).toString('hex') + '@127.0.0.1:55473/postgres',
      { mode: 0o600 },
    )
  const url = new URL(readFileSync(file, 'utf8').trim())
  if (!existsSync(resolve(data, 'PG_VERSION'))) {
    const pw = resolve(root, 'init.password')
    writeFileSync(pw, url.password, { mode: 0o600 })
    try {
      run('initdb', [
        '-D',
        data,
        '-U',
        url.username,
        '--encoding=UTF8',
        '--locale=C',
        '--auth=scram-sha-256',
        '--pwfile=' + pw,
      ])
    } finally {
      rmSync(pw, { force: true })
    }
  }
  if (!existsSync(resolve(data, 'postmaster.pid')))
    run('pg_ctl', [
      '-D',
      data,
      '-l',
      resolve(root, 'pg.log'),
      '-o',
      '-h 127.0.0.1 -p ' + url.port,
      '-w',
      'start',
    ])
  console.log('Local PostgreSQL on loopback port ' + url.port)
}
