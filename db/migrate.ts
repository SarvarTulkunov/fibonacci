import postgres from 'postgres'
import { drizzle } from 'drizzle-orm/postgres-js'
import { migrate } from 'drizzle-orm/postgres-js/migrator'
import { databaseUrl } from './url'
const client = postgres(databaseUrl(), { max: 1, onnotice: () => {} })
try {
  await client`select pg_advisory_lock(421705401)`
  await migrate(drizzle(client), {
    migrationsFolder: 'db/migrations',
    migrationsSchema: 'fibonacci_migrations',
  })
  console.log('PostgreSQL schema up to date')
} finally {
  await client.end()
}
