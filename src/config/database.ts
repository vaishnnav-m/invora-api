import { Sequelize } from "sequelize";
import { config } from "./index.js";

export const sequelize = new Sequelize(config.db.uri)