# Build Stage
FROM node:12.20-alpine AS build
WORKDIR /app
COPY package*.json /app/
RUN npm install 
COPY ./ /app/
RUN NODE_ENV=NodeJsManjero ng build --output-path=dist 



# Run Stage
FROM nginx:1.21-alpine as production-stage
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 4201
CMD ["nginx", "-g", "daemon off;"]
