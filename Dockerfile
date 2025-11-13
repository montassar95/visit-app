# Stage 1 - Build Angular app
FROM node:10.24.1 as build

# Set the working directory in the container
WORKDIR /dist/src/app

# Copy package.json and package-lock.json to the container
COPY package*.json ./

# Run command in Virtual directory
RUN npm cache clean --force

# Copy the entire project to the container
COPY . .

# Install dependencies
RUN npm install

# Build the Angular app for production
RUN npm run build 




#### Stage 2 - Build Nginx image ###
FROM nginx:alpine

# Copy the Angular build from Stage 1 to the Nginx directory
COPY --from=build /dist/src/app/dist/visit-app /usr/share/nginx/html

# Copy Nginx configuration file
COPY /nginx.conf  /etc/nginx/conf.d/default.conf

# Expose port 80 to the outside world
EXPOSE 80

# Start Nginx in the foreground (non-daemon mode)
#CMD ["nginx", "-g", "daemon off;"]
