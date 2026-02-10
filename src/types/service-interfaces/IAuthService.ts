import { SyncUserDto, UserResponseDto } from "../dtos/user.dto";

export interface IAuthService {
   syncUser(data:SyncUserDto): Promise<UserResponseDto>;
}