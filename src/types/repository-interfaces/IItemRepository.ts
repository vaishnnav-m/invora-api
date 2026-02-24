import { Item } from "@prisma/client";
import { CreateItemDto } from "../dtos/item.dto";

export interface IItemRepository {
   create(data: CreateItemDto): Promise<Item>;
   findById(id: string): Promise<Item | null>;
   findAll(userId: string, limit: number, skip: number, search?: string): Promise<{ items: Item[], total: number }>;
   update(id: string, data: Partial<CreateItemDto>): Promise<Item>;
   delete(id: string): Promise<void>;

   // Dashboard methods
   getTotalStock(userId: string): Promise<number>;
   getLowStockItems(userId: string, threshold: number, limit: number): Promise<Item[]>;
}
