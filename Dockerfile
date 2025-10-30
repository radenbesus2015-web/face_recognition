FROM node:20-bullseye-slim AS build

WORKDIR /app/frontend

ENV PNPM_HOME="/root/.local/share/pnpm"
ENV PATH="$PNPM_HOME:$PATH"

RUN corepack enable

ARG VITE_WS_HTTP_BASE=backend:5000
ARG VITE_TLS_CONNECTION=insecure
ENV VITE_WS_HTTP_BASE=${VITE_WS_HTTP_BASE} \
    VITE_TLS_CONNECTION=${VITE_TLS_CONNECTION}

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm build

FROM nginx:1.25-alpine AS runtime

COPY --from=build /app/frontend/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
