FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
COPY services/user-service/package.json services/user-service/package.json
COPY services/api-gateway/package.json services/api-gateway/package.json
RUN npm install --omit=dev

COPY services/user-service services/user-service

EXPOSE 3001

CMD ["npm", "run", "start", "-w", "services/user-service"]
