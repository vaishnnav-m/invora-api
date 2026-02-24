import { Sale } from "@prisma/client";
import { CreateSalesDto } from "../dtos/sales.dto";

export interface ISalesRepository {
   create(data: CreateSalesDto): Promise<Sale>;
   findById(id: string): Promise<Sale | null>;
   findAll(userId: string, limit: number, skip: number, customerId?: string): Promise<{ sales: Sale[], total: number }>;
   update(id: string, data: Partial<CreateSalesDto>): Promise<Sale>;
   delete(id: string): Promise<void>;

   // Dashboard methods
   getCount(userId: string): Promise<number>;
   getSum(userId: string): Promise<{ totalRevenue: number; totalItemsSold: number }>;
   getRecentSales(userId: string, limit: number): Promise<any[]>;
   getSalesByDateRange(userId: string, startDate: Date): Promise<any[]>;
   getUniqueCustomerCount(userId: string): Promise<number>;
}
