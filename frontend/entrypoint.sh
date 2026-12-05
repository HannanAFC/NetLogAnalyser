#!/bin/sh
set -e

if [ -f /app/node_modules/.pnpm-lock.yaml ] && ! diff -q --strip-trailing-cr /app/pnpm-lock.yaml /app/node_modules/.pnpm-lock.yaml >/dev/null 2>&1; then
  echo "Lockfile mismatch, reinstalling dependencies..."
  find /app/node_modules -mindepth 1 -delete
  pnpm install --no-frozen-lockfile
fi

exec pnpm run dev --host