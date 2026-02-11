import "reflect-metadata"
import express from "express"
import cors from "cors"
import { prisma } from "./config/database";
import { config } from "./config";
import { DependencyInjection } from "./di";

import itemRoutes from "./routes/item.routes";

const app = express();
const PORT = config.server.port

DependencyInjection.registerAll()

const corsOptions = {
   origin: config.cors.origin,
   methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
   credentials: true,
   allowedHeaders: ["Authorization", "Content-Type"],
};

app.use(cors(corsOptions))
app.use(express.json());
app.use("/items", itemRoutes);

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