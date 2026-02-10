import { User } from "@prisma/client";
import { SyncUserDto } from "../dtos/user.dto";

export interface IUserRepository {
   findClerkId(clerkUserId: string): Promise<User | null>;
   create(data: SyncUserDto): Promise<User>
}
