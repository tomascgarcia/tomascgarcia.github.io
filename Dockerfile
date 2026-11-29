# syntax=docker/dockerfile:1

# --- Build: compila el sitio estático con Astro ---
FROM node:22-alpine AS build

WORKDIR /app

# Copiar solo los manifiestos para aprovechar la caché de capas
COPY package.json package-lock.json ./
RUN npm ci

# Copiar el resto del proyecto y generar dist/
COPY . .
RUN npm run build

# --- Runtime: sirve dist/ con Nginx ---
FROM nginx:alpine AS runtime

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1/ >/dev/null || exit 1
