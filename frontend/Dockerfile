FROM node:26.13.0-slim
WORKDIR /app

RUN npm install -g corepack

RUN corepack enable

# Pin pnpm's store to the container's own filesystem. Without this, pnpm probes
# the project dir (/app) to pick a store location, and that probe fails on
# Windows bind mounts (ENOENT unlinking /app/_tmp_*).
ENV pnpm_config_store_dir=/root/.local/share/pnpm/store

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .

COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

CMD ["/entrypoint.sh"]