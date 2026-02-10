import "reflect-metadata"
import express from "express"
import { prisma } from "./config/database";
import { config } from "./config";
import { DependencyInjection } from "./di";

const app = express();
const PORT = config.server.port

DependencyInjection.registerAll()

app.use("/auth")

async function startServer() {
   try {
      await prisma.$connect();

      app.listen(PORT, () => {
         console.log(`Server started at the port ${PORT}`)
      })

   } catch (error) {
      console.error("DB connection failed:", error);
      process.exit(1);
   }
}

startServer()