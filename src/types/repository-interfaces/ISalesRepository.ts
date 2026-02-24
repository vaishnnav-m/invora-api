import { Sale } from "@prisma/client";
import { CreateSalesDto } from "../dtos/sales.dto";

export interface ISalesRepository {
   create(data: CreateSalesDto): Promise<Sale>;
   findById(id: string): Promise<Sale | null>;
   findAll(userId: string, limit: number, skip: number): Promise<{ sales: Sale[], total: number }>;
   update(id: string, data: Partial<CreateSalesDto>): Promise<Sale>;
   delete(id: string): Promise<void>;
}
