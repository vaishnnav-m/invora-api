import { Customer } from "@prisma/client";
import { CreateCustomerDto } from "../dtos/customer.dto";

export interface ICustomerRepository {
   create(data: CreateCustomerDto): Promise<Customer>;
   findById(id: string): Promise<Customer | null>;
   findAll(userId: string, limit: number, skip: number, search?: string): Promise<{ customers: Customer[], total: number }>;
   update(id: string, data: Partial<CreateCustomerDto>): Promise<Customer>;
   delete(id: string): Promise<void>;
}
