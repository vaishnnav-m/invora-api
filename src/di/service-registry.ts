import { container } from "tsyringe";
import { IItemService } from "../types/service-interfaces/IItemService";
import { ItemService } from "../services/item.service";
import { ICustomerService } from "../types/service-interfaces/ICustomerService";
import { CustomerService } from "../services/customer.service";
import { ISaleService } from "../types/service-interfaces/ISaleService";
import { SaleService } from "../services/sale.service";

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
   }
}
