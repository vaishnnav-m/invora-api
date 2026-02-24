import { Request, Response } from "express";
import { inject, injectable } from "tsyringe";
import { IItemService } from "../types/service-interfaces/IItemService";
import { AppError } from "../shared/utils/AppError";
import { ICustomerController } from "../types/controller-interfaces/ICustomerController";
import { ICustomerService } from "../types/service-interfaces/ICustomerService";

@injectable()
export class CustomerController implements ICustomerController {
   constructor(@inject("ICustomerService") private _customerService: ICustomerService) { }

   async create(req: Request, res: Response) {
      if (!req?.auth?.userId) throw new AppError("Unauthorized", 401);

      await this._customerService.createCustomer({
         ...req.body,
         userId: req?.auth.userId
      });

      res.status(201).json({ success: true, message: "Successfully created customer" });
   }

   async get(req: Request, res: Response) {
      if (!req?.auth?.userId) throw new AppError("Unauthorized", 401);

      const item = await this._customerService.getCustomer(req.params.id as string, req.auth.userId);

      res.status(200).json({ success: true, data: item });
   }

   async getAll(req: Request, res: Response) {
      if (!req?.auth?.userId) throw new AppError("Unauthorized", 401);
      const page = req.query.page ? Number(req.query.page) : 1;
      const search = req.query.search as string;
      const { customers, pagination } = await this._customerService.getCustomers(req.auth.userId, page, search);

      res.status(200).json({ success: true, data: customers, pagination });
   }

   async update(req: Request, res: Response) {
      if (!req?.auth?.userId) throw new AppError("Unauthorized", 401);

      await this._customerService.updateCustomer(req.params.id as string, req.auth.userId, req.body);

      res.status(200).json({ success: true, message: "Item deleted successfully" });
   }

   async delete(req: Request, res: Response) {
      if (!req?.auth?.userId) throw new AppError("Unauthorized", 401);

      await this._customerService.deleteCustomer(req.params.id as string, req.auth.userId);

      res.status(200).json({ success: true, message: "Item deleted successfully" });
   }
}
