export interface Stock {
  id: number,
  quantity: number,
  reserved: number,
  product: StockProduct
}

export interface StockProduct {
  id: number,
  name: string,
  categoryName: string,
}
