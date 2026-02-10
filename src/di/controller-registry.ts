import { container } from "tsyringe";
import { IAuthController } from "../types/controller-interfaces/IAuthController";
import { AuthController } from "../controllers/auth.controller";

export class ControllerRegistry {
   static registerControllers(): void {
      container.register<IAuthController>("IAuthController", {
         useClass: AuthController
      })
   }
}