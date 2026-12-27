import { existsSync, readFileSync } from 'node:fs'
import { loadEnvFile } from 'node:process'
if (existsSync('.env')) loadEnvFile()
export function databaseUrl() {
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL
  if (existsSync('.local/postgres.url')) return readFileSync('.local/postgres.url', 'utf8').trim()
  throw Error('Set DATABASE_URL or run npm run db:local first')
}
