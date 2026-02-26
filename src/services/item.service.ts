import { inject, injectable } from "tsyringe";
import { Item } from "@prisma/client";
import { IItemService } from "../types/service-interfaces/IItemService";
import { IItemRepository } from "../types/repository-interfaces/IItemRepository";
import { CreateItemDto } from "../types/dtos/item.dto";
import { AppError } from "../shared/utils/AppError";
import { IPagination } from "../types/common/IPagination";

@injectable()
export class ItemService implements IItemService {
   constructor(@inject("IItemRepository") private _itemRepo: IItemRepository) { }

   async createItem(data: CreateItemDto): Promise<Item> {
      if (data.quantity < 0) throw new AppError("Invalid Quantity", 400);
      if (data.price < 0) throw new AppError("Invalid Price", 400);

      return await this._itemRepo.create(data);
   }

   async getItem(id: string, userId: string): Promise<Item> {
      const item = await this._itemRepo.findById(id);

      if (!item) throw new AppError("Item not found", 404);
      if (item.userId !== userId) throw new AppError("Unauthorized access to item", 403);

      return item;
   }

   async getItems(userId: string, page: number, search?: string): Promise<{ items: Item[], pagination: IPagination }> {
      const limit = 10;
      const skip = (page - 1) * limit;

      const { items, total } = await this._itemRepo.findAll(userId, limit, skip, search);

      return {
         items,
         pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
         }
      };
   }

   async updateItem(id: string, userId: string, data: Partial<CreateItemDto>): Promise<Item> {
      const item = await this._itemRepo.findById(id);

      if (!item) throw new AppError("Item not found", 404);
      if (item.userId !== userId) throw new AppError("Unauthorized update", 403);

      return await this._itemRepo.update(id, data);
   }

   async deleteItem(id: string, userId: string): Promise<void> {
      const item = await this._itemRepo.findById(id);

      if (!item) throw new AppError("Item not found", 404);
      if (item.userId !== userId) throw new AppError("Unauthorized delete", 403);

      try {
         await this._itemRepo.delete(id);
      } catch (error: any) {
         if (error.code === 'P2003') {
            throw new AppError("Item cannot be deleted while sales records exist. Remove related sales first.", 400);
         }
         throw error;
      }
   }
}
