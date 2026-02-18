import { container } from "tsyringe";
import { IItemService } from "../types/service-interfaces/IItemService";
import { ItemService } from "../services/item.service";
import { ICustomerService } from "../types/service-interfaces/ICustomerService";
import { CustomerService } from "../services/customer.service";

export class ServiceRegistry {
   static registerServices(): void {
      container.register<IItemService>("IItemService", {
         useClass: ItemService
      })
      container.register<ICustomerService>("ICustomerService", {
         useClass: CustomerService
      })
   }
}
