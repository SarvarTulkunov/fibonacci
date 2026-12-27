# PostgreSQL and content publishing

The React app uses a same-origin Hono API. Vite supplies the API locally and in preview. The Cloudflare Worker serves it in production. PostgreSQL holds the published catalog, version history, learner records, attempts and badges. The browser keeps an in-memory copy of current progress.

## Local development

Use Node 24 and PostgreSQL 17 tools on PATH. With DATABASE_URL unset, run the following from the project root.

```sh
npm ci
npm run db:dev
npm run dev
```

The local helper creates an isolated cluster in `.local/pgdata` on 127.0.0.1 port 55473. The generated connection string is in `.local/postgres.url`. Keep that directory private. To stop only this cluster, use `npm run db:stop`. Running `npm run db:dev` again reuses its data, runs pending migrations and refreshes the seeded content.

For an existing development database, copy `.env.example` to `.env`, set DATABASE_URL, and use `npm run db:setup` then `npm run dev`. Use a separate test or development database for Playwright. Tests create real guest profiles and exercise attempts. They do not require a Supabase account.

## Schema changes

1. Edit [schema.ts](schema.ts) and run `npm run db:generate -- --name short_description`.
2. Review the SQL and metadata in [migrations](migrations). Keep them together in version control. Use a new migration to change an applied migration.
3. Back up persistent data before destructive changes. Run `npm run db:migrate` with the direct connection for the target database. The migrator uses a session advisory lock and a journal in `fibonacci_migrations`. Use a direct or session connection for this operation.
4. Run `npm run db:seed` for content changes. The seed validates JSON and publishes it in one transaction. `npm run db:setup` combines steps 3 and 4.

Migrations and content publication are explicit release operations. Building assets or starting the Worker does not change the schema. Keep releases backwards compatible while the previous Worker is serving requests.

## Adding a subject

Edit [catalog.json](../content/catalog.json) to add a subject, course and module. The ordered topic list contains slugs, each pointing to one file in `content/`. IDs are permanent lowercase strings with optional digits and hyphens. Titles and positions can change. Choose unique IDs within each table.

For example, add `speed` to a module and create `content/speed.json` with this structure.

```json
{
  "id": "speed",
  "title": "Tezlik",
  "question": "Tezlik qanday aniqlanadi?",
  "needs": "Masofa va vaqt",
  "lessons": [{
    "id": "speed-intro", "version": 1, "name": "Masofa",
    "title": "Bir sekundda qancha yo‘l bosasiz?",
    "intro": "10 metrni 2 sekundda bosib o‘tdingiz.",
    "blocks": [
      {"type": "paragraph", "text": "O‘rtacha tezlikni topish uchun masofani vaqtga bo‘ling."},
      {"type": "formula", "latex": "v = s/t"}
    ]
  }],
  "practiceSets": [{
    "id": "speed-basics", "title": "Tezlikni topish",
    "exercises": [{
      "id": "speed-walk", "version": 1, "skill": "O‘rtacha tezlik",
      "prompt": "12 metrni 3 sekundda bosib o‘tdingiz. O‘rtacha tezligingiz qancha?",
      "unit": "m/s", "answer": 4, "hint": "Masofani vaqtga bo‘ling.",
      "steps": [{"why": "Har sekundga o‘rtacha 4 metr to‘g‘ri keladi.", "math": "12 ÷ 3 = 4 m/s"}]
    }]
  }]
}
```

- A topic needs at least one lesson. A reading-only topic can have an empty practiceSets array. Each practice set has one or more exercises. The UI presents sets as one ordered sequence. An exercise can appear in different topics, once per topic. Use identical content for the same ID and version.
- [Content schemas](../shared/content.ts) define paragraphs, formulas, example steps, images, optional interactive checks, numerical exercises and multiple choice questions. For multiple choice, the answer must match one option exactly. Exercises may have any positive number of solution steps. Use a URL and alt text for images. Store large media separately.
- Built-in experiment and drawing names resolve to React components. See [catalog.ts](../src/app/catalog.ts), [CoursePage.tsx](../src/course/CoursePage.tsx) and [Sketch.tsx](../src/course/Sketch.tsx). Add new interactive behavior in code and register its key in the validator and renderer. Existing numbered diagrams support up to three highlighted steps. The database never supplies executable code.
- Increment the lesson or exercise version when its contents change. Published versions are immutable. Reordering retains credit by ID and version. A new version starts fresh for that item. Attempts still reference the exact old version. Use a new ID for a different concept.
- Republishing a topic retires omitted lessons and replaces its practice-set membership. Omitting an entire topic from the catalog file leaves its existing database record published. To retire it, set its published flag to false in a migration and remove it from the file. Existing learner records remain intact.

## Learners and badges

The server resolves a learner from an HttpOnly guest cookie or a verified Supabase access token. The guest token is stored as a hash. Losing that cookie loses guest access. On first sign-in with a new account in the same browser, the guest profile is linked to that account. An existing account keeps its own data. Sign in before switching devices.

On first guest load at the old origin, valid `visual-math:v1:` entries are mapped through [legacy.json](../shared/legacy.json). Keep that mapping frozen. The browser removes only acknowledged keys. Conflicts preserve the database copy. A different hostname, port or browser cannot read the original local storage. Supabase may persist its own auth session in the browser.

Reading and experiments use validated snapshots. Self-checks remain instructional and are graded in the browser. Practice grading, history and badge issuance run on the server. Optimistic revisions reject stale writes. Reset archives the current bookmarks and practice state until the next progress write. History and earned badges survive a reset.

Edit [badges.json](../content/badges.json) and reseed to change thresholds, names or descriptions. Both rules count distinct exercises. The without-hints rule counts correct submissions whose current attempt used no explicit hint. Awards are evaluated on a correct submission. Imported progress cannot grant badges. Disabling a badge with `active: false` stops new awards. Add new rule kinds to the validator and [award function](../server/repository.ts). The unique learner and badge pair prevents duplicate awards.

## Performance and cache behavior

- Run `npm run db:migrate` before the first deployment of the caching code. Migration 0002 adds a release UUID to `fibonacci.publication` and an index for counting correctly answered exercises. Grant the runtime role read access to that table as well as the existing content tables.
- Each successful `npm run db:seed` changes the release UUID in the same transaction as the published content. On reload, the dashboard receives the new release and selects fresh cache keys. If a separate publisher or migration changes public content, run `UPDATE fibonacci.publication SET release = gen_random_uuid()` in the same transaction. Keep preview and production on separate hostnames.
- The [Worker Cache API](https://developers.cloudflare.com/workers/runtime-apis/cache/) stores the public catalog and topic data for up to 15 minutes per location. Vite uses a bounded in-memory cache. Public topic responses can also stay in the browser HTTP cache for five minutes. Each open page reuses up to eight topics from its release. Previously published material can remain accessible on an open page or through its old URL during the TTL. Publish only public material here.
- Check `X-Catalog-Cache` on bootstrap and `X-Content-Cache` on public topic reads. The browser sends no credentials to the public content endpoint. Shared entries contain instructional self-checks, examples and public practice prompts. Graded answer keys, worked practice solutions, learner progress and badges stay out of shared cache entries. Personal responses use `private, no-store`. Keep Hyperdrive query caching disabled for this database connection.
- The Worker uses [Smart Placement](https://developers.cloudflare.com/workers/configuration/placement/). The `production` environment in Wrangler binds `HYPERDRIVE` to the direct Supabase endpoint. The database password stays in Hyperdrive. Keep preview bindings separate from production.
- For Supabase Auth, use asymmetric signing keys to enable cached verification with [getClaims](https://supabase.com/docs/reference/javascript/auth-getclaims). The SDK falls back to remote verification for symmetric keys. Local verification accepts an otherwise valid token until it expires. For operations requiring immediate revocation checks, verify the live session separately.

## Cloudflare release checklist

- Provision PostgreSQL and run `npm run db:setup` against its direct URL using a migration role. Keep the `fibonacci` schema private. Use a separate runtime role with schema usage, read access to published content and badge tables, and read/write access to learner tables. Keep database credentials out of Vite variables and source control.
- Set a Worker secret named DATABASE_URL for a direct connection, or configure a Hyperdrive binding named HYPERDRIVE in [wrangler.jsonc](../wrangler.jsonc) with the actual configuration ID. The Worker prefers Hyperdrive. Disable query caching for learner data. Keep production and preview databases separate.
- Optional email login uses SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY on the Worker. Set both and allow the deployed site URL in Supabase Auth redirect settings. Never supply a service-role key. Sign-in is available in Yordam when configured.
- Run `npm run build` and `npm run deploy:production -- --dry-run`. The Cloudflare production deploy command is `npm run deploy:production`. Only this named environment has the live database and Supabase Auth configuration. Use the same command after a fresh build for a direct release. A static-only upload cannot serve the API.
- Before a public rollout, configure backups, retention for guest data and request throttling, and verify sign-in, progress transfer and restore on a staging database.
