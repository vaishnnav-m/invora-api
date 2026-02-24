import { Router } from "express";
import { container } from "tsyringe";
import { requireAuth } from "../config/clerk";
import { SaleController } from "../controllers/sale.controller";

export const createSaleRouter = () => {
   const router = Router();
   const controller = container.resolve(SaleController);

   router.post("/", requireAuth, controller.create.bind(controller));
   router.get("/", requireAuth, controller.getAll.bind(controller));
   router.get("/:id", requireAuth, controller.get.bind(controller));
   router.put("/:id", requireAuth, controller.update.bind(controller));
   router.delete("/:id", requireAuth, controller.delete.bind(controller));

   return router;
};
