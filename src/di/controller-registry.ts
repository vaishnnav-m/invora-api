import { container } from "tsyringe";
import { IItemController } from "../types/controller-interfaces/IItemController";
import { ItemController } from "../controllers/item.controller";
import { ICustomerController } from "../types/controller-interfaces/ICustomerController";
import { CustomerController } from "../controllers/customer.controller";
import { ISaleController } from "../types/controller-interfaces/ISaleController";
import { SaleController } from "../controllers/sale.controller";


import { IDashboardController } from "../types/controller-interfaces/IDashboardController";
import { DashboardController } from "../controllers/dashboard.controller";


export class ControllerRegistry {
   static registerControllers(): void {
      container.register<IItemController>("IItemController", {
         useClass: ItemController
      })
      container.register<ICustomerController>("ICustomerController", {
         useClass: CustomerController
      })
      container.register<ISaleController>("ISaleController", {
         useClass: SaleController
      })
      container.register<IDashboardController>("IDashboardController", {
         useClass: DashboardController
      })
   }
}