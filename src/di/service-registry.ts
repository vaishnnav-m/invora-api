import { container } from "tsyringe";
import { IItemService } from "../types/service-interfaces/IItemService";
import { ItemService } from "../services/item.service";
import { ICustomerService } from "../types/service-interfaces/ICustomerService";
import { CustomerService } from "../services/customer.service";
import { ISaleService } from "../types/service-interfaces/ISaleService";
import { SaleService } from "../services/sale.service";

import { IDashboardService } from "../types/service-interfaces/IDashboardService";
import { DashboardService } from "../services/dashboard.service";

export class ServiceRegistry {
   static registerServices(): void {
      container.register<IItemService>("IItemService", {
         useClass: ItemService
      })
      container.register<ICustomerService>("ICustomerService", {
         useClass: CustomerService
      })
      container.register<ISaleService>("ISaleService", {
         useClass: SaleService
      })
      container.register<IDashboardService>("IDashboardService", {
         useClass: DashboardService
      })
   }
}
