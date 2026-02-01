const dotenv = require("dotenv");
dotenv.config();
module.exports = {
  PORT: process.env.PORT || 4000,
  DB_HOST: process.env.DB_HOST,
  DB_PORT: Number(process.env.DB_PORT || 5432),
  DB_USER: process.env.DB_USER || "postgres",
  DB_PASSWORD: process.env.DB_PASSWORD || "12345",
  DB_NAME: process.env.DB_NAME || "ecommerce_db",
  ADMIN_KEY: process.env.ADMIN_KEY || "0000",
};
