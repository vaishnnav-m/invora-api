import { container } from "tsyringe";
import { IItemController } from "../types/controller-interfaces/IItemController";
import { ItemController } from "../controllers/item.controller";


export class ControllerRegistry {
   static registerControllers(): void {
      container.register<IItemController>("IItemController", {
         useClass: ItemController
      })
   }
}