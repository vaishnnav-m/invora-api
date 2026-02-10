import { User } from "@prisma/client";
import { IUserRepository } from "../types/repository-interfaces/IUserRepository";
import { prisma } from "../config/database";
import { SyncUserDto } from "../types/dtos/user.dto";
import { injectable } from "tsyringe";

@injectable()
export class UserRepository implements IUserRepository {
   async findClerkId(clerkUserId: string): Promise<User | null> {
      return prisma.user.findUnique({
         where: { clerkUserId }
      })
   }

   async create(data: SyncUserDto): Promise<User> {
      return prisma.user.create({ data });
   }
}