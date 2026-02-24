import { injectable } from "tsyringe";
import { prisma } from "../config/database";
import { Sale } from "@prisma/client";
import { ISalesRepository } from "../types/repository-interfaces/ISalesRepository";
import { CreateSalesDto } from "../types/dtos/sales.dto";

@injectable()
export class SalesRepository implements ISalesRepository {
   async create(data: CreateSalesDto): Promise<Sale> {
      return await prisma.sale.create({ data });
   }

   async findById(id: string): Promise<Sale | null> {
      return await prisma.sale.findUnique({
         where: { id },
         include: { customer: true, item: true }
      });
   }

   async findAll(userId: string, limit: number, skip: number, customerId?: string): Promise<{ sales: Sale[], total: number }> {
      const where: any = { userId };

      if (customerId) {
         where.customerId = customerId;
      }

      const [sales, total] = await prisma.$transaction([
         prisma.sale.findMany({
            where,
            skip,
            take: limit,
            include: { customer: true, item: true },
            orderBy: { date: 'desc' }
         }),
         prisma.sale.count({ where })
      ]);
      return { sales, total };
   }

   async update(id: string, data: Partial<CreateSalesDto>): Promise<Sale> {
      return await prisma.sale.update({ where: { id }, data });
   }

   async delete(id: string): Promise<void> {
      await prisma.sale.delete({ where: { id } });
   }

   async getCount(userId: string): Promise<number> {
      return await prisma.sale.count({ where: { userId } });
   }

   async getSum(userId: string): Promise<{ totalRevenue: number; totalItemsSold: number }> {
      const result = await prisma.sale.aggregate({
         where: { userId },
         _sum: { total: true, quantity: true }
      });
      return {
         totalRevenue: result._sum.total || 0,
         totalItemsSold: result._sum.quantity || 0
      };
   }

   async getRecentSales(userId: string, limit: number): Promise<any[]> {
      return await prisma.sale.findMany({
         where: { userId },
         orderBy: { date: 'desc' },
         take: limit,
         include: {
            customer: true,
            item: true
         }
      });
   }

   async getSalesByDateRange(userId: string, startDate: Date): Promise<any[]> {
      return await prisma.sale.findMany({
         where: {
            userId,
            date: { gte: startDate }
         },
         select: {
            date: true,
            total: true
         },
         orderBy: { date: 'asc' }
      });
   }

   async getUniqueCustomerCount(userId: string): Promise<number> {
      const result = await prisma.sale.groupBy({
         where: { userId },
         by: ['customerId'],
      });
      return result.length;
   }
}
