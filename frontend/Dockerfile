FROM node:24-alpine AS build
WORKDIR /app

ARG VITE_MODE=docker

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build -- --mode $VITE_MODE

FROM nginx:alpine
RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:80 || exit 1

CMD ["nginx", "-g", "daemon off;"]