
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';

import {
  form,
  FormField,
  FormRoot,
  required,
  min,
  applyEach,
  FieldTree
} from '@angular/forms/signals';

import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';

import { ClientsStore } from '@/features/clients/store/clients.store';
import { ProductsStore } from '@/features/warehouse/store/products.store';
import Client from '@/features/clients/types/client.interface';
import { Order, OrderFormModel, OrderPost } from '@/features/orders/types/order.interface';
import { SnackBarService } from '@/core/services/snackbar.service';
import { MESSAGES } from '@/core/constants/messages.constants';
import { OrdersStore } from '@/features/orders/store/orders.store';

const initialFormValue: OrderFormModel = {
  paid: false,
  note: '',
  date: new Date(),
  dateDelivery: null,
  delivered: false,
  orderProducts: [],
};

@Component({
  selector: 'app-client-detail-order-form',
  imports: [
    FormField,
    FormRoot,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule,
    MatSlideToggleModule,
    MatPaginatorModule,
    MatTableModule,
    MatIconModule,
    MatSnackBarModule,
  ],
  templateUrl: './client-detail-order-form.component.html',
  styleUrl: './client-detail-order-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClientDetailOrderFormComponent {
  private readonly orderStore = inject(OrdersStore);
  private readonly clientStore = inject(ClientsStore);
  private readonly productStore = inject(ProductsStore);
  private readonly _snackBar = inject(SnackBarService);

  // Form model: single source of truth
  protected readonly orderModel = signal<OrderFormModel>({
    ...initialFormValue,
  });

  // Signal Form definition
  protected readonly orderForm = form(
    this.orderModel,
    (path) => {
      required(path.date);

      applyEach(path.orderProducts, (product) => {
        required(product.productId);
        required(product.quantity);
        min(product.quantity, 1);
      });
    },
    {
      submission: {
        action: async (field) => this.onSubmit(field)
      },
    }
  );

  // protected readonly selectedId = signal<number>(0);

  // protected readonly productQuantity = signal<number>(0);

  // protected readonly orderDeliveredOldValue = signal<boolean>(false);

  // Difference between old and new amount
  // protected readonly orderEditQuantity = signal<number>(0);

  // protected readonly categoryId = signal<number | undefined>(undefined);

  protected readonly selectedClient = computed<Client | null>(
    () => this.clientStore.activeClient()
  );
  // protected readonly selectedClientId = computed<number | null>(
  //   () => this.clientStore.selectedClientId()
  // );

  protected readonly allProducts = computed(
    () => this.productStore.products()
  );

  ngOnInit(): void {
    this.productStore.fetchProducts();
  }

  protected addProduct(): void {
    this.orderModel.update(model => ({
      ...model,
      orderProducts: [
        ...model.orderProducts,
        {
          productId: null,
          quantity: null,
        },
      ],
    }));
  }

  protected removeProduct(index: number): void {
    this.orderModel.update(model => ({
      ...model,
      orderProducts: model.orderProducts.filter(
        (_, i) => i !== index
      ),
    }));
  }

  onSelectProduct(productId: number): void {
    // const product = this.allProducts().find(
    //   (item) => item.id === productId
    // );

    // if (!product) {
    //   this.productQuantity.set(0);
    //   this.categoryId.set(undefined);
    //   return;
    // }

    // this.productQuantity.set(product.quantity);
    // this.categoryId.set(product.categoryId);

    // Keep the selected product's quantity separate from
    // the quantity the customer actually orders.
  }

  async onSubmit(field: FieldTree<OrderFormModel, string | number, "writable">) {
    if (!this.selectedClient()) {
      this._snackBar.error(MESSAGES.somethingWentWrong);
      return;
    }

    if (field().invalid()) {
      this._snackBar.error(MESSAGES.invalidForm);
      return;
      // this._snackBar.open('Unesite podatke', 'ok', {
      //   duration: 5000,
      //   verticalPosition: 'top',
      // });
    }

    console.log('Field test:', field());
    const orderForm = field().value();

    console.log('Submitting order:', orderForm);
    // const value = this.orderModel();
    const order: OrderPost = {
      customerId: this.selectedClient()!.id,
      delivered: orderForm.delivered,
      paid: orderForm.paid,
      dateDelivery: orderForm.dateDelivery,
      date: orderForm.date,
      note: orderForm.note,
      orderProducts: orderForm.orderProducts
    }
    // const order = {
    //   id: 123,
    //   clientId: this.selectedId(),
    //   productId: value.productId!,
    //   categoryId: this.categoryId(),
    //   quantity: value.quantity!,
    //   date: value.date!,
    //   paid: value.paid,
    //   dateDelivery: value.dateDelivery!,
    //   delivered: value.delivered,
    //   note: value.note,
    // };
    const result = await this.orderStore.saveOrder(order);
    if (!result.success) {
      this._snackBar.error(result.error);
      return;
    }

    this._snackBar.success(MESSAGES.successfullOrder);

    // // Reset the model
    // this.orderModel.set({ ...initialFormValue });

    // this.productQuantity.set(0);
    // this.categoryId.set(undefined);
  }
}
