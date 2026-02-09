# Build stage
FROM node:18-alpine AS builder
WORKDIR /usr/src/app

# Install dependencies
COPY package*.json ./
RUN npm ci

# Copy sources and build
COPY . .
RUN npm run build

# Run stage
FROM node:18-alpine
WORKDIR /usr/src/app

ENV NODE_ENV=production

# Only install production deps
COPY package*.json ./
RUN npm ci --only=production

# Copy compiled code
COPY --from=builder /usr/src/app/dist ./dist

EXPOSE 3000
CMD ["node", "dist/main"]
