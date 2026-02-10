import { inject, injectable } from "tsyringe";
import { IAuthController } from "../types/controller-interfaces/IAuthController";
import { Request, Response } from "express";
import { IAuthService } from "../types/service-interfaces/IAuthService";

@injectable()
export class AuthController implements IAuthController {
   constructor(@inject("IAuthService") private _authService: IAuthService) { }

   async syncUser(req: Request, res: Response) {

   }
}