import { inject, injectable } from "tsyringe";
import { ICustomerService } from "../types/service-interfaces/ICustomerService";
import { ICustomerRepository } from "../types/repository-interfaces/ICustomerRepository";
import { CreateCustomerDto } from "../types/dtos/customer.dto";
import { Customer } from "@prisma/client";
import { AppError } from "../shared/utils/AppError";
import { IPagination } from "../types/common/IPagination";

@injectable()
export class CustomerService implements ICustomerService {
   constructor(@inject("ICustomerRepository") private _customerRepo: ICustomerRepository) { }

   async createCustomer(data: CreateCustomerDto): Promise<Customer> {
      return await this._customerRepo.create(data);
   }

   async getCustomer(id: string, userId: string): Promise<Customer> {
      const Customer = await this._customerRepo.findById(id);

      if (!Customer) throw new AppError("Customer not found", 404);
      if (Customer.userId !== userId) throw new AppError("Unauthorized access to Customer", 403);

      return Customer;
   }

   async getCustomers(userId: string, page: number, search?: string): Promise<{ customers: Customer[], pagination: IPagination }> {
      const limit = 10;
      const skip = (page - 1) * limit;

      const { customers, total } = await this._customerRepo.findAll(userId, limit, skip, search);

      return {
         customers,
         pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
         }
      };
   }

   async updateCustomer(id: string, userId: string, data: Partial<CreateCustomerDto>): Promise<Customer> {
      const Customer = await this._customerRepo.findById(id);

      if (!Customer) throw new AppError("Customer not found", 404);
      if (Customer.userId !== userId) throw new AppError("Unauthorized update", 403);

      return await this._customerRepo.update(id, data);
   }

   async deleteCustomer(id: string, userId: string): Promise<void> {
      const customer = await this._customerRepo.findById(id);
      console.log(customer);

      if (!customer) throw new AppError("Customer not found", 404);
      if (customer.userId !== userId) throw new AppError("Unauthorized delete", 403);

      try {
         await this._customerRepo.delete(id);
      } catch (error: any) {
         if (error.code === 'P2003') {
            throw new AppError("Customer cannot be deleted while sales records exist. Remove related sales first.", 400);
         }
         throw error;
      }
   }
}