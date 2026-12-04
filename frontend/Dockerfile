# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html
COPY --from=builder /app/dist /app

# Custom nginx config for SPA
RUN echo 'server {     listen 3000;     location / {         root /usr/share/nginx/html;         index index.html;         try_files $uri $uri/ /index.html;     }     location /api {         proxy_pass http://backend:5000;     } }' > /etc/nginx/conf.d/default.conf

EXPOSE 3000
CMD ["nginx", "-g", "daemon off;"]
