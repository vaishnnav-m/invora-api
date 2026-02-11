export interface CreateItemDto {
   name: string;
   description?: string;
   quantity: number;
   price: number;
   category: string;
   userId: string;
}
