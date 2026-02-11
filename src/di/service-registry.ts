import { container } from "tsyringe";
import { IItemService } from "../types/service-interfaces/IItemService";
import { ItemService } from "../services/item.service";

export class ServiceRegistry {
   static registerServices(): void {
      container.register<IItemService>("IItemService", {
         useClass: ItemService
      })
   }
}
