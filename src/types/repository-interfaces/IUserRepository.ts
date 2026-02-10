import { User } from "@prisma/client";

export interface IUserRepository {
   findClerkId(clerkUserId: string): Promise<User | null>
}
