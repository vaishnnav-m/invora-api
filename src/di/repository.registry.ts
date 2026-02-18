import { container } from "tsyringe";
import { IItemRepository } from "../types/repository-interfaces/IItemRepository";
import { ItemRepository } from "../repositories/item.repository";
import { ICustomerRepository } from "../types/repository-interfaces/ICustomerRepository";
import { CustomerRepository } from "../repositories/customer.repository";

export class RepositoryRegistry {
   static registerRepositories(): void {
      container.register<IItemRepository>("IItemRepository", {
         useClass: ItemRepository
      })
      container.register<ICustomerRepository>("ICustomerRepository", {
         useClass: CustomerRepository
      })
   }
}