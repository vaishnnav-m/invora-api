import { Request, Response } from "express";
import { inject, injectable } from "tsyringe";
import { ISaleController } from "../types/controller-interfaces/ISaleController";
import { ISaleService } from "../types/service-interfaces/ISaleService";
import { AppError } from "../shared/utils/AppError";

@injectable()
export class SaleController implements ISaleController {
   constructor(
      @inject("ISaleService") private _saleService: ISaleService
   ) { }

   async create(req: Request, res: Response) {
      if (!req?.auth?.userId) throw new AppError("Unauthorized", 401);

      const sale = await this._saleService.createSale({
         ...req.body,
         userId: req.auth.userId
      });

      res.status(201).json({ success: true, data: sale });
   }

   async get(req: Request, res: Response) {
      if (!req?.auth?.userId) throw new AppError("Unauthorized", 401);

      const sale = await this._saleService.getSale(req.params.id as string, req.auth.userId);

      res.status(200).json({ success: true, data: sale });
   }

   async getAll(req: Request, res: Response) {
      if (!req?.auth?.userId) throw new AppError("Unauthorized", 401);
      const page = req.query.page ? Number(req.query.page) : 1;
      const customerId = req.query.customerId as string;

      const { sales, pagination } = await this._saleService.getSales(req.auth.userId, page, customerId);

      res.status(200).json({ success: true, data: sales, pagination });
   }

   async update(req: Request, res: Response) {
      if (!req?.auth?.userId) throw new AppError("Unauthorized", 401);

      const sale = await this._saleService.updateSale(
         req.params.id as string,
         req.auth.userId,
         req.body
      );

      res.status(200).json({ success: true, data: sale });
   }

   async delete(req: Request, res: Response) {
      if (!req?.auth?.userId) throw new AppError("Unauthorized", 401);

      await this._saleService.deleteSale(req.params.id as string, req.auth.userId);

      res.status(200).json({ success: true, message: "Sale deleted successfully" });
   }
}
