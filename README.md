# backend-vibe-code

A small todo API built with Express 5, TypeScript and MongoDB (Mongoose), with
interactive API docs at `/docs`.

## Requirements

- Node.js 22.13+ or 24
- pnpm 10 (the exact version is pinned in `package.json`)
- Docker, to run MongoDB locally

## Getting started

1. Install the dependencies:

   ```sh
   pnpm install
   ```

2. Create your environment file, then replace `change-me` with your own password
   in both places:

   ```sh
   cp .env.example .env
   ```

3. Start MongoDB:

   ```sh
   docker compose up -d
   ```

4. Start the server:

   ```sh
   pnpm dev
   ```

The server listens on <http://localhost:3000>. Set `PORT` to use another port.

The database username and password are applied only when the database volume is
first created, so changing them in `.env` later does not change the database. If
your password contains characters such as `@` or `:`, URL-encode it in
`MONGODB_URI`.

## API

| Method | Path          | Description                      |
| ------ | ------------- | -------------------------------- |
| GET    | `/health`     | Check that the server is running |
| GET    | `/todos`      | List todos                       |
| POST   | `/todos`      | Create a todo                    |
| GET    | `/todos/{id}` | Get a todo                       |
| PATCH  | `/todos/{id}` | Update a todo                    |
| DELETE | `/todos/{id}` | Delete a todo                    |

- Interactive docs (Scalar): <http://localhost:3000/docs>
- OpenAPI spec: <http://localhost:3000/docs/openapi.json>

The docs page loads its script from the jsDelivr CDN, so it needs internet
access. It is served in every environment, including production.

## Scripts

| Command           | What it does                                         |
| ----------------- | ---------------------------------------------------- |
| `pnpm dev`        | Run from source, restarting on TypeScript changes    |
| `pnpm build`      | Compile to `dist/` and copy the YAML files           |
| `pnpm start`      | Run the built server                                 |
| `pnpm test`       | Run the tests once                                   |
| `pnpm test:watch` | Run the tests on every change                        |
| `pnpm format`     | Format the files with Prettier                       |
| `pnpm check`      | Type check, lint, check formatting and run the tests |

The tests need MongoDB running. The todo tests use a temporary database and drop
it afterwards, so your development data is not touched.

## Project structure

```text
src/
  app.ts              Express app: mounts each module's router and the docs
  server.ts           Connects to MongoDB and starts listening
  db.ts               Database connection
  config/swagger.ts   Builds the OpenAPI spec and serves /docs
  modules/
    health/           Health route and its YAML
    todos/            Todo model and routes, each with its YAML
  shared/             API schemas that any module can use
```

## Adding a module

1. Create a folder in `src/modules/` with a `*.routes.ts` and a `*.routes.yaml`
   file. If it stores data, add `*.model.ts` and `*.model.yaml`.
2. Mount the router in `src/app.ts`. Add `express.json()` if it accepts a request
   body.
3. Add the new operations to the expected list in `src/docs.test.ts`.

### Writing the YAML

- Every file in `src/` ending in `.routes.yaml` or `.model.yaml` is merged into
  the spec automatically.
- The YAML is written by hand. Update it when you change a route or a model.
- Reuse definitions with `$ref`. Don't use YAML anchors (`&name`):
  `swagger-jsdoc` silently skips a file that declares one.
- `pnpm dev` does not restart when only a YAML file changes. Restart it to see
  the change.
