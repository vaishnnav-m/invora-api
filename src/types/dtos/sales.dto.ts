export interface CreateSalesDto {
   date: Date;
   quantity: number;
   total: number
   payment: string;
   userId: string;
   customerId: string;
   itemId: string
}

export interface SaleResponseDto {
   id: string;
   itemId: string;
   itemName: string;
   quantity: number;
   date: string;
   customerName: string;
   total: number;
   paymentMethod: 'Cash' | 'Card' | 'Online';
}