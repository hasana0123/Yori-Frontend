export type Role = "artisan" | "supplier" | "customer";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export interface JobPost {
  id: string;
  title: string;
  description: string;
  supplierId: string;
  bookedBy?: string; // 👈 THIS LINE IS IMPORTANT
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  artisanName: string;
}