# Build Stage
FROM node:14 AS build
WORKDIR /app
COPY package*.json /app/
RUN npm install 
COPY ./ /app/
RUN npm install -g @angular/cli
RUN npm run build -- --output-path=dist

# Run Stage
FROM nginx:1.21-alpine as production-stage
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 4001
CMD ["nginx", "-g", "daemon off;"]
