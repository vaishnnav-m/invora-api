import { CreateSalesDto, SaleResponseDto } from "../dtos/sales.dto";
import { IPagination } from "../common/IPagination";

export interface ISaleService {
   createSale(data: CreateSalesDto): Promise<SaleResponseDto>;
   getSale(id: string, userId: string): Promise<SaleResponseDto>;
   getSales(userId: string, page: number, customerId?: string): Promise<{ sales: SaleResponseDto[], pagination: IPagination }>;
   updateSale(id: string, userId: string, data: Partial<CreateSalesDto>): Promise<SaleResponseDto>;
   deleteSale(id: string, userId: string): Promise<void>;
}
