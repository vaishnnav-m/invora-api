import { Router } from "express";
import { ItemController } from "../controllers/item.controller";
import { container } from "tsyringe";
import { requireAuth } from "../config/clerk";
import { ClerkExpressRequireAuth } from "@clerk/clerk-sdk-node";

export const createItemRouter = () => {
   const router = Router();
   const controller = container.resolve(ItemController);

   router.post("/", requireAuth, controller.create.bind(controller));
   router.get("/", requireAuth, controller.getAll.bind(controller));
   router.get("/:id", requireAuth, controller.get.bind(controller));
   router.put("/:id", requireAuth, controller.update.bind(controller));
   router.delete("/:id", requireAuth, controller.delete.bind(controller));

   return router;
};
