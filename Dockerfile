# Build Stage
FROM node:12.20-alpine AS build
WORKDIR /app
COPY package*.json /app/
RUN npm install 
COPY ./ /app/
RUN ./node_modules/.bin/ng --output-path=dist

# Run Stage
FROM caddy:latest as production-stage
COPY --from=build /app/dist /usr/share/caddy/html
EXPOSE 4201
CMD ["caddy", "run", "--config", "/etc/caddy/Caddyfile"]
