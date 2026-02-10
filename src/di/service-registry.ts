import { container } from "tsyringe";
import { IAuthService } from "../types/service-interfaces/IAuthService";
import { AuthService } from "../services/auth.service";

export class ServiceRegistry {
   static registerServices(): void {
      container.register<IAuthService>("IAuthService", {
         useClass: AuthService
      })
   }
}
