# Stage 1: Build the application
FROM node:20-alpine

WORKDIR /server

# Copy package.json and package-lock.json
COPY ./package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Expose ports
EXPOSE 4200

# Start the application with PM2 (In production)
CMD ["npm", "start"]