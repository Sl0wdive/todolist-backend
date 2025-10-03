import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const { DB_PASS, DB_USER, DB_NAME, DB_HOST } = process.env;

if (!DB_PASS || !DB_USER || !DB_NAME || !DB_HOST) {
  throw new Error("Missing required environment variables for DB connection.");
}

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
  host: DB_HOST,
  dialect: "sqlite",
  storage: "./database.sqlite",
  logging: false,
});

export default sequelize;
