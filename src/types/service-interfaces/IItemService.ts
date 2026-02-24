import { Item } from "@prisma/client";
import { CreateItemDto } from "../dtos/item.dto";
import { IPagination } from "../common/IPagination";

export interface IItemService {
   createItem(data: CreateItemDto): Promise<Item>;
   getItem(id: string, userId: string): Promise<Item>;
   getItems(userId: string, page: number, search?: string): Promise<{ items: Item[], pagination: IPagination }>;
   updateItem(id: string, userId: string, data: Partial<CreateItemDto>): Promise<Item>;
   deleteItem(id: string, userId: string): Promise<void>;
}