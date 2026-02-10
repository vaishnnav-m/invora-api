import { inject, injectable } from "tsyringe";
import { IAuthService } from "../types/service-interfaces/IAuthService";
import { IUserRepository } from "../types/repository-interfaces/IUserRepository";
import { SyncUserDto, UserResponseDto } from "../types/dtos/user.dto";

@injectable()
export class AuthService implements IAuthService {
   constructor(@inject("IUserRepository") private _userRepo: IUserRepository) { }

   async syncUser(data: SyncUserDto): Promise<UserResponseDto> {
      let user = await this._userRepo.findClerkId(data.clerkUserId);

      if (!user) {
         user = await this._userRepo.create(data);
      }

      return {
         id: user.id,
         name: user.name,
         email: user.email,
         createdAt: user.createdAt
      }
   }
}
