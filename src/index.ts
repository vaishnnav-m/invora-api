import "reflect-metadata"
import express from "express"
import cors from "cors"
import { prisma } from "./config/database";
import { config } from "./config";
import { DependencyInjection } from "./di";
import { createItemRouter } from "./routes/item.routes";
import { handleError } from "./middlewares/error.middleware";
import { createCostomerRouter } from "./routes/customer.routes";
import { createSaleRouter } from "./routes/sale.routes";
import { createDashboardRouter } from "./routes/dashboard.routes";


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

app.use("/api/v1/items", createItemRouter());
app.use("/api/v1/customers", createCostomerRouter());
app.use("/api/v1/sales", createSaleRouter());
app.use("/api/v1/dashboard", createDashboardRouter());

app.use(handleError);

async function startServer() {
   try {
      await prisma.$connect();
      console.log("Db Connected")
      app.listen(PORT, () => {
         console.log(`Server started at the port ${PORT}`)
      })
   } catch (error) {
      console.error("DB connection failed:", error);
      process.exit(1);
   }
}

startServer()
