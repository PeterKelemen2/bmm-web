# Build stage
FROM node:26.8.1-alpine AS build

WORKDIR /app

# copy dependency manifests first (for caching)
COPY ../package.json ../bun.lock ./

RUN bun install

# copy source
COPY . .

RUN bun run build

# Production stage
FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]