import { Request, Response } from "express";
import { IItemController } from "../types/controller-interfaces/IItemController";
import { inject, injectable } from "tsyringe";
import { IItemService } from "../types/service-interfaces/IItemService";
import { AppError } from "../shared/utils/AppError";

@injectable()
export class ItemController implements IItemController {
   constructor(@inject("IItemService") private _itemService: IItemService) { }

   async create(req: Request, res: Response) {
      if (!req?.auth?.userId) throw new AppError("Unauthorized", 401);

      const item = await this._itemService.createItem({
         ...req.body,
         userId: req?.auth.userId
      });

      res.status(201).json({ success: true, data: item });
   }

   async get(req: Request, res: Response) {
      if (!req?.auth?.userId) throw new AppError("Unauthorized", 401);

      const item = await this._itemService.getItem(req.params.id as string, req.auth.userId);

      res.status(200).json({ success: true, data: item });
   }

   async getAll(req: Request, res: Response) {
      if (!req?.auth?.userId) throw new AppError("Unauthorized", 401);
      const page = req.query.page ? Number(req.query.page) : 1;
      const search = req.query.search as string;

      const { items, pagination } = await this._itemService.getItems(req.auth.userId, page, search);

      res.status(200).json({ success: true, data: items, pagination });
   }

   async update(req: Request, res: Response) {
      if (!req?.auth?.userId) throw new AppError("Unauthorized", 401);

      const item = await this._itemService.updateItem(req.params.id as string, req.auth.userId, req.body);

      res.status(200).json({ success: true, data: item });
   }

   async delete(req: Request, res: Response) {
      if (!req?.auth?.userId) throw new AppError("Unauthorized", 401);

      await this._itemService.deleteItem(req.params.id as string, req.auth.userId);

      res.status(200).json({ success: true, message: "Item deleted successfully" });
   }
}
