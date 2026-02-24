import { Request, Response } from "express";
import { inject, injectable } from "tsyringe";
import { IDashboardController } from "../types/controller-interfaces/IDashboardController";
import { IDashboardService } from "../types/service-interfaces/IDashboardService";
import { AppError } from "../shared/utils/AppError";

@injectable()
export class DashboardController implements IDashboardController {
   constructor(
      @inject("IDashboardService") private _dashboardService: IDashboardService
   ) { }

   async getStats(req: Request, res: Response) {
      if (!req?.auth?.userId) throw new AppError("Unauthorized", 401);

      const stats = await this._dashboardService.getStats(req.auth.userId);

      res.status(200).json({
         success: true,
         data: stats
      });
   }

   async sendReport(req: Request, res: Response) {
      if (!req?.auth?.userId) throw new AppError("Unauthorized", 401);

      await this._dashboardService.sendReport(req.auth.userId);

      res.status(200).json({
         success: true,
         message: "Report sent successfully"
      });
   }
}
