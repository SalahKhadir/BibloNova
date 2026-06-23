FROM node:24-alpine AS base
WORKDIR /app

COPY package*.json ./
RUN npm ci

# --- Development Stage ---
FROM base AS dev
# Copy the rest of the source code
COPY . .
# Start Vite dev server exposing all network interfaces
CMD ["npm", "run", "dev", "--", "--host"]

# --- Build Stage ---
FROM base AS build
ARG VITE_MODE=docker
COPY . .
RUN npm run build -- --mode $VITE_MODE

# --- Production Stage ---
FROM nginx:alpine AS prod
RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf

# The dist directory matches Vite's default build output
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:80 || exit 1

CMD ["nginx", "-g", "daemon off;"]