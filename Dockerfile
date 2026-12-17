# Build the Angular app
FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
# Where the browser will find the backend, e.g. --build-arg API_URL=https://api.example.com
ARG API_URL=http://localhost:3000
RUN sed -i "s#http://localhost:3000#${API_URL}#" src/environments/environment.ts
RUN npx ng build

# Serve the built files with nginx
FROM nginx:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/printogram-frontend/browser /usr/share/nginx/html
EXPOSE 80
