FROM node:22-bookworm-slim AS build
WORKDIR /app
COPY package*.json ./
RUN --mount=type=cache,target=/root/.npm npm ci
COPY . .
ARG GIT_COMMIT=unknown
ARG BUILT_AT=
ENV REACT_APP_API_URL=/api/ REACT_APP_GIT_COMMIT=$GIT_COMMIT REACT_APP_BUILT_AT=$BUILT_AT
RUN --mount=type=cache,target=/app/node_modules/.cache npm run build
FROM nginx:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/build /usr/share/nginx/html
