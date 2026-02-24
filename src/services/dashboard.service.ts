import { inject, injectable } from "tsyringe";
import { DashboardStats, IDashboardService } from "../types/service-interfaces/IDashboardService";
import { ISalesRepository } from "../types/repository-interfaces/ISalesRepository";
import { IItemRepository } from "../types/repository-interfaces/IItemRepository";

@injectable()
export class DashboardService implements IDashboardService {
   constructor(
      @inject("ISalesRepository") private _salesRepo: ISalesRepository,
      @inject("IItemRepository") private _itemRepo: IItemRepository
   ) { }

   async getStats(userId: string): Promise<DashboardStats> {
      const today = new Date();
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(today.getDate() - 7);

      const [
         salesCount,
         salesSums,
         totalInventory,
         activeCustomersCount,
         lowStockItems,
         recentSales,
         salesLast7Days
      ] = await Promise.all([
         this._salesRepo.getCount(userId),
         this._salesRepo.getSum(userId),
         this._itemRepo.getTotalStock(userId),
         this._salesRepo.getUniqueCustomerCount(userId),
         this._itemRepo.getLowStockItems(userId, 10, 5),
         this._salesRepo.getRecentSales(userId, 5),
         this._salesRepo.getSalesByDateRange(userId, sevenDaysAgo)
      ]);

      // Process sales overview for graph
      const overviewMap = new Map<string, { sales: number; revenue: number }>();

      // Initialize last 7 days
      for (let i = 6; i >= 0; i--) {
         const d = new Date();
         d.setDate(today.getDate() - i);
         const dateStr = d.toISOString().split('T')[0];
         overviewMap.set(dateStr, { sales: 0, revenue: 0 });
      }

      salesLast7Days.forEach(sale => {
         const dateStr = sale.date.toISOString().split('T')[0];
         if (overviewMap.has(dateStr)) {
            const current = overviewMap.get(dateStr)!;
            overviewMap.set(dateStr, {
               sales: current.sales + 1,
               revenue: current.revenue + sale.total
            });
         }
      });

      const salesOverview = Array.from(overviewMap.entries()).map(([date, data]) => ({
         date,
         ...data
      }));

      return {
         salesSummary: {
            totalRevenue: salesSums.totalRevenue,
            totalSales: salesCount,
            totalItemsSold: salesSums.totalItemsSold
         },
         lowStockAlert: lowStockItems,
         salesOverview,
         recentSales: recentSales.map(sale => ({
            id: sale.id,
            customerName: sale.customer?.name || 'N/A',
            itemName: sale.item?.name || 'N/A',
            amount: sale.total,
            date: sale.date,
            status: 'Completed'
         })),
         activeCustomers: activeCustomersCount,
         totalInventory: totalInventory,
         salesCount: salesCount
      };
   }
}
