import { Router } from "express";
import { container } from "tsyringe";
import { requireAuth } from "../config/clerk";
import { IDashboardController } from "../types/controller-interfaces/IDashboardController";

export const createDashboardRouter = () => {
   const router = Router();
   const controller = container.resolve<IDashboardController>("IDashboardController");

   router.get(
      "/stats",
      requireAuth,
      controller.getStats.bind(controller)
   );

   return router;
};
