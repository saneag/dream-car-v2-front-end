# Dream Car frontend

Production is built with `npm ci` and `npm run build`, then served by Nginx.
The Docker build sets `REACT_APP_API_URL=/api/`, keeping requests and uploaded
images on the same public origin. Development can set this variable in an
ignored `.env` file to a local API address with a trailing slash.
The app uses Vite: `npm run dev` serves it on port 3000, `npm test` runs Vitest
and `npm run lint` runs ESLint. The API's `CORS_ORIGINS` must include
`http://localhost:3000` for cross-origin development.

Keep this checkout beside `dream-car-v2-back-end`. Deployment, PostgreSQL data migration,
private settings, and the one-command server launcher are documented in the
[backend deployment guide](https://github.com/saneag/dream-car-v2-back-end/blob/master/DEPLOYMENT.md).

The `/version` page shows this build's commit and time (`GIT_COMMIT` and
`BUILT_AT` build args, baked in as `REACT_APP_GIT_COMMIT` and
`REACT_APP_BUILT_AT`) next to the backend's `/api/version`.
