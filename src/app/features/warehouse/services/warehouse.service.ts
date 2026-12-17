import { NoToastMessage } from '@/core/constants/http.constants';
import { Product, ProductEdit } from '@/features/warehouse/types/product.interface';
import { HttpClient, HttpContext } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ProductStockCreate, Stock } from '../types/stock.interface';

@Injectable({
  providedIn: 'root',
})
export class WarehouseService {
  private readonly http = inject(HttpClient)

  private readonly url = "/stock"

  fetchProducts(): Observable<Stock[]> {
    return this.http.get<Stock[]>(this.url, {
      context: new HttpContext().set(NoToastMessage, true)
    });
  }

  post(product: Partial<ProductStockCreate>): Observable<ProductStockCreate> {
    return this.http.post<ProductStockCreate>(this.url, product);
  }

  put(product: ProductEdit): Observable<Product> {
    return this.http.put<Product>(`${this.url}/${product.id}`, product);
  }

  delete(id: number): Observable<Product> {
    return this.http.delete<Product>(`${this.url}/${id}`);
  }

}
