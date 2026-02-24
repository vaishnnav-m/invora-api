import { injectable } from "tsyringe";
import { ICustomerRepository } from "../types/repository-interfaces/ICustomerRepository";
import { prisma } from "../config/database";
import { CreateCustomerDto } from "../types/dtos/customer.dto";
import { Customer } from "@prisma/client";

@injectable()
export class CustomerRepository implements ICustomerRepository {
   async create(data: CreateCustomerDto): Promise<Customer> {
      return await prisma.customer.create({ data });
   }

   async findById(id: string): Promise<Customer | null> {
      return await prisma.customer.findUnique({ where: { id } });
   }

   async findAll(userId: string, limit: number, skip: number, search?: string): Promise<{ customers: Customer[], total: number }> {
      const where: any = { userId };

      if (search) {
         where.OR = [
            { name: { contains: search, mode: 'insensitive' } },
            { email: { contains: search, mode: 'insensitive' } },
            { mobile: { contains: search, mode: 'insensitive' } },
         ];
      }

      const [customers, total] = await prisma.$transaction([
         prisma.customer.findMany({ where, skip, take: limit, orderBy: { createdAt: 'desc' } }),
         prisma.customer.count({ where })
      ]);
      return { customers, total };
   }

   async update(id: string, data: Partial<CreateCustomerDto>): Promise<Customer> {
      return await prisma.customer.update({ where: { id }, data });
   }

   async delete(id: string): Promise<void> {
      await prisma.customer.delete({ where: { id } });
   }
}
