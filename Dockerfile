# syntax=docker/dockerfile:1

FROM node:24-alpine AS base
WORKDIR /app

# Install all dependencies (including dev) for building
FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci

# Compile TypeScript to dist/
FROM deps AS build
COPY tsconfig.json ./
COPY src ./src
RUN npm run build

# Install production-only dependencies
# (mkdir keeps the COPY below valid even when there are no runtime deps yet)
FROM base AS prod-deps
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && mkdir -p node_modules

# Final minimal runtime image
FROM base AS runtime
ENV NODE_ENV=production
COPY --from=prod-deps /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY package.json ./
USER node
CMD ["node", "dist/index.js"]
