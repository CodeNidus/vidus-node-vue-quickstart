FROM node:22-slim

ENV NODE_ENV=production
ENV PORT=3030

WORKDIR /app

# Install dependencies first so this layer is cached until package*.json changes
COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force

# Copy the rest of the application
COPY --chown=node:node . .

# Run as the unprivileged user that ships with the node image
USER node

EXPOSE 3030

CMD ["node", "index.js"]
