import { Customer } from "@prisma/client";
import { CreateCustomerDto } from "../dtos/customer.dto";
import { IPagination } from "../common/IPagination";

export interface ICustomerService {
   createCustomer(data: CreateCustomerDto): Promise<Customer>;
   getCustomer(id: string, userId: string): Promise<Customer>;
   getCustomers(userId: string, page: number, search?: string): Promise<{ customers: Customer[], pagination: IPagination }>;
   updateCustomer(id: string, userId: string, data: Partial<CreateCustomerDto>): Promise<Customer>;
   deleteCustomer(id: string, userId: string): Promise<void>;
}