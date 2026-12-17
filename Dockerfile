# Build the Angular app
FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npx ng build

# Serve it with nginx, which also forwards /api and /uploads to the backend
FROM nginx:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/printogram-frontend/browser /usr/share/nginx/html
EXPOSE 80
