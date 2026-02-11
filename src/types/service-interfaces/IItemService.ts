import { Item } from "@prisma/client";
import { CreateItemDto } from "../dtos/item.dto";

export interface IItemService {
   createItem(data: CreateItemDto): Promise<Item>;
   getItem(id: string, userId: string): Promise<Item>;
   getItems(userId: string): Promise<Item[]>;
   updateItem(id: string, userId: string, data: Partial<CreateItemDto>): Promise<Item>;
   deleteItem(id: string, userId: string): Promise<void>;
}