# Stage 1: Build the application
FROM node:20-alpine

WORKDIR /server

# Copy package.json and package-lock.json
COPY ./package*.json ./

# Install dependencies
RUN npm install

# Install PM2 globally
RUN npm install -g pm2

# Copy the rest of the application code
COPY . .

# Expose ports
EXPOSE 4200

# Start the application with PM2 (In production)
CMD ["pm2-runtime", "start", "src/server.ts", "--node-args", "--max-old-space-size=4096", "--name", "blackpoint-server"]