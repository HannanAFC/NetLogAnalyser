#!/bin/sh
# Development only: the production image is fully built in CI and runs the server directly (see Dockerfile)

# The API reference pages are generated from the backend's OpenAPI schema, which may not be listening yet
attempts=0
until pnpm run generate:api; do
  attempts=$((attempts + 1))
  if [ "$attempts" -ge 20 ]; then
    echo "Could not generate API pages from $OPENAPI_URL after $attempts attempts, continuing with the existing pages"
    break
  fi
  echo "Backend not ready, retrying in 3s ($attempts/20)..."
  sleep 3
done

echo "Starting documentation site (development)..."
pnpm run dev --host
