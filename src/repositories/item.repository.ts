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

   async findAll(userId: string, limit: number, skip: number, search?: string): Promise<{ items: Item[], total: number }> {
      const where: any = { userId };

      if (search) {
         where.OR = [
            { name: { contains: search, mode: 'insensitive' } },
            { description: { contains: search, mode: 'insensitive' } },
            { category: { contains: search, mode: 'insensitive' } },
         ];
      }

      const [items, total] = await prisma.$transaction([
         prisma.item.findMany({ where, skip, take: limit, orderBy: { createdAt: 'desc' } }),
         prisma.item.count({ where })
      ]);
      return { items, total };
   }

   async update(id: string, data: Partial<CreateItemDto>): Promise<Item> {
      return await prisma.item.update({ where: { id }, data });
   }

   async delete(id: string): Promise<void> {
      await prisma.item.delete({ where: { id } });
   }

   async getTotalStock(userId: string): Promise<number> {
      const result = await prisma.item.aggregate({
         where: { userId },
         _sum: { quantity: true }
      });
      return result._sum.quantity || 0;
   }

   async getLowStockItems(userId: string, threshold: number, limit: number): Promise<Item[]> {
      return await prisma.item.findMany({
         where: {
            userId,
            quantity: { lt: threshold }
         },
         take: limit,
         orderBy: { quantity: 'asc' }
      });
   }
}
