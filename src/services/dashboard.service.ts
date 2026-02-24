import { inject, injectable } from "tsyringe";
import nodemailer from "nodemailer";
import { clerkClient } from "@clerk/clerk-sdk-node";
import { DashboardStats, IDashboardService } from "../types/service-interfaces/IDashboardService";
import { ISalesRepository } from "../types/repository-interfaces/ISalesRepository";
import { IItemRepository } from "../types/repository-interfaces/IItemRepository";
import { config } from "../config";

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

      const salesCount = await this._salesRepo.getCount(userId);
      const salesSums = await this._salesRepo.getSum(userId);
      const totalInventory = await this._itemRepo.getTotalStock(userId);
      const activeCustomersCount = await this._salesRepo.getUniqueCustomerCount(userId);
      const lowStockItems = await this._itemRepo.getLowStockItems(userId, 10, 5);
      const recentSales = await this._salesRepo.getRecentSales(userId, 5);
      const salesLast7Days = await this._salesRepo.getSalesByDateRange(userId, sevenDaysAgo);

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

   async sendReport(userId: string): Promise<void> {
      try {
         const user = await clerkClient.users.getUser(userId);
         const emailAddress = user.emailAddresses.find(e => e.id === user.primaryEmailAddressId)?.emailAddress || user.emailAddresses[0]?.emailAddress;

         if (!emailAddress) {
            throw new Error("User has no email address associated.");
         }

         const stats = await this.getStats(userId);

         const htmlTemplate = `
            <h2>Your Dashboard Report</h2>
            <p>Here is your latest dashboard summary:</p>
            
            <h3>Sales Summary</h3>
            <ul>
               <li><b>Total Revenue:</b> $${stats.salesSummary.totalRevenue}</li>
               <li><b>Total Sales:</b> ${stats.salesSummary.totalSales}</li>
               <li><b>Items Sold:</b> ${stats.salesSummary.totalItemsSold}</li>
            </ul>

            <h3>Inventory Overview</h3>
            <ul>
               <li><b>Total Inventory Items:</b> ${stats.totalInventory}</li>
               <li><b>Active Customers:</b> ${stats.activeCustomers}</li>
            </ul>

            ${stats.lowStockAlert.length > 0 ? `
               <h3 style="color: red;">Low Stock Alerts!</h3>
               <ul>
                  ${stats.lowStockAlert.map(item => `<li>${item.name} - Only ${item.quantity} left in stock.</li>`).join('')}
               </ul>
            ` : '<p><i>All items are sufficiently stocked.</i></p>'}
            
            <br>
            <p>Thank you for using our system!</p>
         `;


         let authOptions: any = undefined;

         if (process.env.SMTP_USER && process.env.SMTP_PASS) {
            authOptions = {
               user: process.env.SMTP_USER,
               pass: process.env.SMTP_PASS
            };
         } else {
            console.log("No SMTP credentials found in .env, falling back to an automatically generated Ethereal test account.");
            const testAccount = await nodemailer.createTestAccount();
            authOptions = {
               user: testAccount.user,
               pass: testAccount.pass
            };
         }

         const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
               user: config.nodeMailer.EMAIL_USER,
               pass: config.nodeMailer.EMAIL_PASS,
            },
         });

         const mailOptions = {
            from: process.env.SMTP_FROM_EMAIL || '"Invora Dashboard" <reports@invora.app>',
            to: emailAddress,
            subject: 'Your Detailed Dashboard Report',
            html: htmlTemplate
         };

         const info = await transporter.sendMail(mailOptions);
         console.log(`Report sent successfully to ${emailAddress}`);

         if (!process.env.SMTP_USER) {
            console.log("Test email URL to view report: %s", nodemailer.getTestMessageUrl(info));
         }

      } catch (error) {
         console.error('Failed to send dashboard report:', error);
         throw error;
      }
   }
}
