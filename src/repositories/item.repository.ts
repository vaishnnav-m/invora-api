import { injectable } from "tsyringe";
import { IItemRepository } from "../types/repository-interfaces/IItemRepository";
import { CreateItemDto } from "../types/dtos/item.dto";
import { prisma } from "../config/database";
import { Item } from "@prisma/client";

@injectable()
export class ItemRepository implements IItemRepository {
   async create(data: CreateItemDto): Promise<Item> {
      return await prisma.item.create({ data });
   }

   async findById(id: string): Promise<Item | null> {
      return await prisma.item.findUnique({ where: { id } });
   }

   async findAll(userId: string): Promise<Item[]> {
      return await prisma.item.findMany({ where: { userId } });
   }

   async update(id: string, data: Partial<CreateItemDto>): Promise<Item> {
      return await prisma.item.update({ where: { id }, data });
   }

   async delete(id: string): Promise<void> {
      await prisma.item.delete({ where: { id } });
   }
}
