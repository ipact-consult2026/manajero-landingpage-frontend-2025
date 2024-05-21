# Build Stage
FROM node:18.13.0-alpine AS build
WORKDIR /app
COPY package*.json /app/
RUN npm install --legacy-peer-deps
RUN npm install -g @angular/cli
COPY ./ /app/
RUN npm run build -- --output-path=dist

# Run Stage
FROM nginx:1.21-alpine as production-stage
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 4001
CMD ["nginx", "-g", "daemon off;"]
