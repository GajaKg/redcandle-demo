import { Product } from "@/features/warehouse/types/product.interface";

export interface Order {
  id: number;
  paid: boolean,
  date: Date | string,
  dateDelivery: Date | null;
  delivered: boolean,
  note: string,
  orderProducts: Product[]
}

export interface OrderFormModel {
  paid: boolean;
  date: Date | null;
  dateDelivery: Date | null;
  delivered: boolean;
  note: string;
  orderProducts: OrderProductForm[];
}

export interface OrderProductForm {
  productId: number | null;
  quantity: number | null;
}


export interface OrderPost {
  customerId: number;
  paid: boolean,
  dateDelivery: Date | null,
  date: Date | null,
  delivered: boolean,
  note: string | null,
  orderProducts: OrderProductForm[]
}

