export interface SyncUserDto {
   name: string;
   clerkUserId: string;
   email: string;
}

export interface UserResponseDto {
   id: string
   name: string | null;
   email: string;
   createdAt: Date
}