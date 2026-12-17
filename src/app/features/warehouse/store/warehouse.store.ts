import { Order } from '@/features/orders/types/order.interface';
import { Product, ProductEdit } from '@/features/warehouse/types/product.interface';
import { computed, inject } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { first, firstValueFrom, forkJoin, lastValueFrom, map, tap } from 'rxjs';
import { ProductService } from '../services/product.service';
import { ClientsStore } from '@/features/clients/store/clients.store';
import Client from '@/features/clients/types/client.interface';
import { Category } from '@/features/categories/types/category.interface';
import { SnackBarService } from '@/core/services/snackbar.service';
import { CategoriesService } from '@/features/categories/services/categories.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { ProductStockCreate, Stock } from '../types/stock.interface';
import { WarehouseService } from '../services/warehouse.service';



type StockState = {
  stock: Stock[] | any;
};

const initialState: StockState = {
  stock: [],
};

export const WarehouseStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods(
    (
      store,
      warehouseService = inject(WarehouseService),
    ) => ({
      async fetchProducts() {
        const stock = await firstValueFrom(warehouseService.fetchProducts());

        patchState(store, (state) => ({
          stock: [...stock],
        }));
      },
      async createProduct(productStock: ProductStockCreate) {
        const response = await firstValueFrom(warehouseService.post(productStock));
        console.log(response);
        patchState(store, (state) => ({
          stock: [...state.stock, response],
        }));
      },
      async deleteProduct(id: number) {
        const responseId = await firstValueFrom(warehouseService.delete(id));
        console.log(id);
        patchState(store, (state) => ({
          stock: state.stock.filter((s: any) => {
            return s.id !== responseId;
          }),
        }));
      },
    })
  ),
  withComputed((store) => {
    // const clientStore = inject(ClientsStore);

    return {
      // selectedProduct: computed<Product | undefined>(() => {
      //   return store
      //     .products()
      //     .find((product: Product) => product.id == store.selectedProductId());
      // }),
    };
  })
);
