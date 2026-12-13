import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  input,
  signal,
  ViewChild,
} from '@angular/core';
import { DatePipe } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { MatDatepicker, MatDatepickerToggle, MatDatepickerInput } from '@angular/material/datepicker';
import { MatInput } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormField, MatLabel } from "@angular/material/form-field";
import { MatPaginator } from '@angular/material/paginator';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { ProductsStore } from '@/features/warehouse/store/products.store';
import { Order } from '@/features/orders/types/order.interface';
import { OrdersStore } from '@/features/orders/store/orders.store';
import { SnackBarService } from '@/core/services/snackbar.service';
import { MESSAGES } from '@/core/constants/messages.constants';
@Component({
  selector: 'app-client-detail-order-list',
  imports: [
    MatTableModule,
    MatIconModule,
    MatButtonModule,
    MatNativeDateModule,
    MatDatepickerModule,
    MatInputModule,
    MatFormFieldModule,
    FormsModule,
    DatePipe,
    MatFormField,
    MatLabel,
    MatPaginator,
    MatSlideToggle,
    MatDatepicker,
    MatDatepickerToggle,
    MatInput,
    MatDatepickerInput,
  ],
  templateUrl: './client-detail-order-list.component.html',
  styleUrls: ['./client-detail-order-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ClientDetailOrderListComponent {
  private readonly productStore = inject(ProductsStore);
  private readonly orderStore = inject(OrdersStore);
  private readonly _snackBar = inject(SnackBarService);

  orders = input.required<Order[]>();

  // DataSource computed from orders
  // dataSource = computed(() => new MatTableDataSource<Order>(this.orders()));
  dataSource = new MatTableDataSource<Order>([]);
  // dataSource = signal(new MatTableDataSource<Order>([]));
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  expandedId = signal<number | null>(null);

  // Columns displayed in the main table
  columnsToDisplay: string[] = [
    'id',
    'date',
    'dateDelivery',
    'paid',
    'delivered',
    'note',
    // 'expand',
    'actions',
  ];
  columnsToDisplayWithExpand = [...this.columnsToDisplay, 'expand'];

  editOrder = signal<Order | undefined>(undefined);

  constructor() {
    // Update dataSource.data whenever orders changes
    effect(() => {
      this.dataSource.data = this.orders();
      // If you have sorting, also reset sort here if needed
    });
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  // Toggle expansion
  toggle(order: Order): void {
    this.expandedId.set(this.expandedId() === order.id ? null : order.id);
  }

  isExpanded(order: Order): boolean {
    return this.expandedId() === order.id;
  }

  async onDeleteOrder(id: number) {
    const result = await this.orderStore.deleteOrder(id);

    if (result.success) {
      this._snackBar.success(MESSAGES.successfullDeletedOrder);
    }
  }

  updateDate(date: Date | null) {
    console.log("updateDate",date)
    if (!date) return;

    this.editOrder.update(order => {
      if (!order) return undefined;

      return {
        ...order,
        date,
      };
    });
  }

  updateDateDelivered(dateDelivery: Date | null) {
    console.log("updateDatedelivered",dateDelivery)
    if (!dateDelivery) return;

    this.editOrder.update(order => {
      if (!order) return undefined;

      return {
        ...order,
        dateDelivery: dateDelivery,
      };
    });
  }

  onEditOrder(order: Order, index: number) {
    console.log('Edit order', order);
    this.editOrder.set(order);
  }

  onEditOrderConfirmed() {
    // event.stopPropagation();

    // this.editOrder.set(structuredClone(order));
  }

  onCancel() {
    this.editOrder.set(undefined);
  }
}
