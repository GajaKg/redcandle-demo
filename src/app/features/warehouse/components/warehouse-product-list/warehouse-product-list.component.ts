import { Component, computed, inject, ViewChild, effect, ChangeDetectionStrategy, OnInit } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatListModule } from '@angular/material/list';
import { MatDialog, } from '@angular/material/dialog';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductFormComponent } from '@/features/warehouse/components/product-form/product-form.component';
import { TitleCardComponent } from '@/shared/components/title-card/title-card.component';
import { ProductsStore } from '@/features/warehouse/store/products.store';
import { Product, ProductEdit } from '@/features/warehouse/types/product.interface';
import { Route } from '@/app.routes';
import { CardComponent } from '@/shared/components/card/card.component';
import { CategoriesStore } from '@/features/categories/store/categories.store';
import { AddCategoryDialogComponent } from '@/features/categories/components/add-category-dialog/add-category-dialog.component';
import { WarehouseStore } from '../../store/warehouse.store';
import { CommonModule, NgClass } from '@angular/common';



@Component({
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatListModule,
    MatButtonModule,
    MatPaginatorModule,
    MatTableModule,
    MatIconModule,
    ReactiveFormsModule,
    NgClass,
    CommonModule
  ],
  selector: 'app-warehouse-product-list',
  styleUrl: './warehouse-product-list.component.scss',
  templateUrl: './warehouse-product-list.component.html',
})
export class WarehouseProductListComponent {
   // private readonly formBuilder = inject(FormBuilder);
  private readonly warehouseStore = inject(WarehouseStore);
  private readonly categoriesStore = inject(CategoriesStore);
  private readonly router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);

  protected displayedColumns: string[] = [
    'id',
    'productName',
    'categoryName',
    'quantity',
    'reserved',
    'available',
    'actions',
  ];

  protected readonly stock = computed(() => this.warehouseStore.stock());
  protected readonly categories = computed(() =>
    this.categoriesStore.categories()
  );
  public dataSource = new MatTableDataSource<Product>(this.stock());

  public editElement?: null | ProductEdit = null;

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor() {
    effect(() => {
      this.dataSource.data = this.stock();
    });
  }

  ngOnInit() {
    this.warehouseStore.fetchProducts();
    this.categoriesStore.getCategories();
  }
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }


  onDeleteProduct(id: number) {
    // this.productsStore.deleteProduct(id);
  }

  onEditProduct(product: ProductEdit) {

    this.editElement = { ...product };
  }

  onEditProductConfirmed() {
    console.log("EDIT", this.editElement)
    // if (this.editElement) {
    //   this.productsStore.editProduct({
    //     id: this.editElement.id,
    //     categoryId: this.editElement.categoryId,
    //     name: this.editElement.name,
    //     quantity: this.editElement.quantity,
    //     reserved: this.editElement.reserved,
    //     stockCapacity: this.editElement.stockCapacity,
    //   });
    //   this.editElement = null;
    // }
  }

  onCancel() {
    this.editElement = null;
  }

  navigate(productId: number) {
    this.router.navigate([Route.Product, productId], {
      relativeTo: this.activatedRoute,
    });
  }


}
