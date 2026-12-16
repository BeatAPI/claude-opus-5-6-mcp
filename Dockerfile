FROM node:22-slim
WORKDIR /app
COPY package*.json tsconfig.json ./
COPY src ./src
COPY configs ./configs
COPY server.json ./
RUN npm ci --ignore-scripts && npm run build
ENTRYPOINT ["node", "dist/index.js"]
