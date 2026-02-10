import { User } from "@prisma/client";
import { IUserRepository } from "../types/repository-interfaces/IUserRepository";
import { prisma } from "../config/database";

export class UserRepository implements IUserRepository {
   async findClerkId(clerkUserId: string): Promise<User | null> {
      return prisma.user.findUnique({
         where: { clerkUserId }
      })
   }
}