import { Item, Sale } from "@prisma/client";

export interface DashboardStats {
   salesSummary: {
      totalRevenue: number;
      totalSales: number;
      totalItemsSold: number;
   };
   lowStockAlert: Item[];
   salesOverview: {
      date: string;
      sales: number;
      revenue: number;
   }[];
   recentSales: any[];
   activeCustomers: number;
   totalInventory: number;
   salesCount: number;
}

export interface IDashboardService {
   getStats(userId: string): Promise<DashboardStats>;
   sendReport(userId: string): Promise<void>;
}
