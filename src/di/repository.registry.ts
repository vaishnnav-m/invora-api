import { container } from "tsyringe";
import { IItemRepository } from "../types/repository-interfaces/IItemRepository";
import { ItemRepository } from "../repositories/item.repository";

export class RepositoryRegistry {
   static registerRepositories(): void {
      container.register<IItemRepository>("IItemRepository", {
         useClass: ItemRepository
      })
   }
}