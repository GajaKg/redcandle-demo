import { Category } from "@/features/categories/types/category.interface";

export interface Stock {
  id: number,
  quantity: number,
  reserved: number,
  product: StockProduct
}

export interface StockProduct {
  id: number,
  name: string,
  category: StockCategory
}

export interface StockCategory extends Omit<Category, "products"> { };


export interface StockUpdate {
  id: number,
  quantity: number,
  reserved: number,
  product: StockProduct
}

export interface StockUpdateProduct {
  id: number,
  name: string,
  category: StockCategory
}

export interface ProductStockCreate {
  categoryId: number,
  productName: string,
  quantity: number,
  reserved: number,
}
