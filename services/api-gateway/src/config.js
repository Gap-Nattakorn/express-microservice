import "dotenv/config";

export const config = {
  env: process.env.NODE_ENV || "development",
  port: Number(process.env.GATEWAY_PORT || 3000),
  services: {
    users: process.env.USER_SERVICE_URL || "http://localhost:3001"
  }
};
