FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
COPY services/api-gateway/package.json services/api-gateway/package.json
COPY services/user-service/package.json services/user-service/package.json
RUN npm install --omit=dev

COPY services/api-gateway services/api-gateway

EXPOSE 3000

CMD ["npm", "run", "start", "-w", "services/api-gateway"]
