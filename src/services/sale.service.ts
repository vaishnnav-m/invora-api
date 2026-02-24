import { inject, injectable } from "tsyringe";
import { ISaleService } from "../types/service-interfaces/ISaleService";
import { ISalesRepository } from "../types/repository-interfaces/ISalesRepository";
import { IItemRepository } from "../types/repository-interfaces/IItemRepository";
import { CreateSalesDto, SaleResponseDto } from "../types/dtos/sales.dto";
import { AppError } from "../shared/utils/AppError";
import { IPagination } from "../types/common/IPagination";

@injectable()
export class SaleService implements ISaleService {
   constructor(
      @inject("ISalesRepository") private _salesRepository: ISalesRepository,
      @inject("IItemRepository") private _itemRepository: IItemRepository
   ) { }

   private mapToResponseDto(sale: any): SaleResponseDto {
      return {
         id: sale.id,
         itemId: sale.itemId,
         itemName: sale.item?.name || 'N/A',
         quantity: sale.quantity,
         date: sale.date.toISOString(),
         customerName: sale.customer?.name || 'N/A',
         total: sale.total,
         paymentMethod: sale.payment as any
      };
   }

   async createSale(data: CreateSalesDto): Promise<SaleResponseDto> {
      const item = await this._itemRepository.findById(data.itemId);
      if (!item) {
         throw new AppError("Item not found", 404);
      }
      if (item.userId !== data.userId) {
         throw new AppError("Unauthorized access to item", 403);
      }
      if (item.quantity < data.quantity) {
         throw new AppError(`Insufficient stock. Only ${item.quantity} items left.`, 400);
      }

      await this._itemRepository.update(item.id, { quantity: item.quantity - data.quantity });

      const sale = await this._salesRepository.create(data);
      // Since create might not return relations, we fetch the full object
      return this.getSale(sale.id, sale.userId);
   }

   async getSale(id: string, userId: string): Promise<SaleResponseDto> {
      const sale = await this._salesRepository.findById(id);

      if (!sale || sale.userId !== userId) {
         throw new AppError("Sale not found", 404);
      }

      return this.mapToResponseDto(sale);
   }

   async getSales(userId: string, page: number, customerId?: string): Promise<{ sales: SaleResponseDto[], pagination: IPagination }> {
      const limit = 10;
      const skip = (page - 1) * limit;

      const { sales, total } = await this._salesRepository.findAll(userId, limit, skip, customerId);

      const pagination: IPagination = {
         total,
         page,
         limit,
         totalPages: Math.ceil(total / limit)
      };

      return {
         sales: sales.map(sale => this.mapToResponseDto(sale)),
         pagination
      };
   }

   async updateSale(id: string, userId: string, data: Partial<CreateSalesDto>): Promise<SaleResponseDto> {
      const existingSale = await this._salesRepository.findById(id);

      if (!existingSale || existingSale.userId !== userId) {
         throw new AppError("Sale not found", 404);
      }

      if ((data.quantity !== undefined && data.quantity !== existingSale.quantity) ||
         (data.itemId !== undefined && data.itemId !== existingSale.itemId)) {

         const existingItem = await this._itemRepository.findById(existingSale.itemId);
         if (existingItem) {
            await this._itemRepository.update(existingItem.id, { quantity: existingItem.quantity + existingSale.quantity });
         }

         const newItemId = data.itemId !== undefined ? data.itemId : existingSale.itemId;
         const newQuantity = data.quantity !== undefined ? data.quantity : existingSale.quantity;

         const newItem = await this._itemRepository.findById(newItemId);
         if (!newItem) {
            throw new AppError("Item not found", 404);
         }
         if (newItem.quantity < newQuantity) {
            if (existingItem) {
               await this._itemRepository.update(existingItem.id, { quantity: existingItem.quantity - existingSale.quantity });
            }
            throw new AppError(`Insufficient stock. Only ${newItem.quantity} left.`, 400);
         }

         await this._itemRepository.update(newItem.id, { quantity: newItem.quantity - newQuantity });
      }

      await this._salesRepository.update(id, data);
      return this.getSale(id, userId);
   }

   async deleteSale(id: string, userId: string): Promise<void> {
      const sale = await this._salesRepository.findById(id);

      if (!sale || sale.userId !== userId) {
         throw new AppError("Sale not found", 404);
      }

      const item = await this._itemRepository.findById(sale.itemId);
      if (item) {
         await this._itemRepository.update(item.id, { quantity: item.quantity + sale.quantity });
      }

      await this._salesRepository.delete(id);
   }
}
