# Build stage
# Build context is the repository root, so all paths here are repo-relative.
FROM oven/bun:1-alpine AS build

WORKDIR /app

# copy dependency manifests first (for caching)
COPY package.json bun.lock ./

RUN bun install --frozen-lockfile

# copy source
COPY . .

RUN bun run build

# Production stage
FROM nginx:alpine

COPY Docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
