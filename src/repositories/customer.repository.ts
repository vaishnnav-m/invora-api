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

   async findAll(userId: string, limit: number, skip: number): Promise<{ customers: Customer[], total: number }> {
      const [customers, total] = await prisma.$transaction([
         prisma.customer.findMany({ where: { userId }, skip, take: limit }),
         prisma.customer.count({ where: { userId } })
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
