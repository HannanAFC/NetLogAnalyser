# For the docs-site, the image is built directly with all images generated as thsi is a slow process.
# The image is then pulled by Dokploy

FROM node:26.12.1-slim AS deps
WORKDIR /app

RUN npm install -g corepack && corepack enable
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

# Development: the source is bind-mounted, and the entrypoint generates the API pages from the running backend
FROM deps AS dev

COPY . .
COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

CMD [ "/entrypoint.sh" ]


FROM deps AS build

# Encoded first and on their own, so the layer is reused until a screenshot or the script changes
COPY assets/screenshots ./assets/screenshots
COPY scripts/optimize-images.ts ./scripts/optimize-images.ts
RUN pnpm run optimize:images

COPY . .

ARG DOCS_URL
ARG FRONTEND_URL
ARG BACKEND_URL
ENV DOCS_URL=$DOCS_URL \
    FRONTEND_URL=$FRONTEND_URL \
    BACKEND_URL=$BACKEND_URL \
    OPENAPI_FILE=/app/openapi.json

RUN test -f openapi.json || { echo "openapi.json is missing: export it with backend/export_openapi.py first"; exit 1; }
RUN pnpm run generate:api && pnpm run build


# The server output imports some packages at runtime instead of bundling them
FROM node:26.12.1-slim AS prod-deps
WORKDIR /app

RUN npm install -g corepack && corepack enable
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --prod --frozen-lockfile


FROM node:26.12.1-slim AS production
WORKDIR /app

ENV NODE_ENV=production
COPY --from=prod-deps /app/node_modules ./node_modules
COPY --from=build /app/.output ./.output
# The API pages read the schema at runtime too (client-side navigation loads them through the server)
COPY --from=build /app/openapi.json ./openapi.json

USER node
EXPOSE 3000
CMD [ "node", ".output/server/index.mjs" ]
