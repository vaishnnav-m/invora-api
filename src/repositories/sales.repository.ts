import { injectable } from "tsyringe";
import { prisma } from "../config/database";
import {  Sale } from "@prisma/client";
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

   async findAll(userId: string, limit: number, skip: number): Promise<{ sales: Sale[], total: number }> {
      const [sales, total] = await prisma.$transaction([
         prisma.sale.findMany({
            where: { userId },
            skip,
            take: limit,
            include: { customer: true, item: true }
         }),
         prisma.sale.count({ where: { userId } })
      ]);
      return { sales, total };
   }

   async update(id: string, data: Partial<CreateSalesDto>): Promise<Sale> {
      return await prisma.sale.update({ where: { id }, data });
   }

   async delete(id: string): Promise<void> {
      await prisma.sale.delete({ where: { id } });
   }
}
