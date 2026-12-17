import {
  Component,
  inject,
  EventEmitter,
  Output,
  computed,
  ChangeDetectionStrategy,
} from '@angular/core';

import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';

import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ProductsStore } from '../../store/products.store';
import { ProductStockCreate } from '../../types/stock.interface';

@Component({
    selector: 'app-product-form',
    imports: [
        FormsModule,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatSelectModule
    ],
    templateUrl: './product-form.component.html',
    styleUrl: './product-form.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductFormComponent {
  private readonly _productStore = inject(ProductsStore);
  private readonly formBuilder = inject(FormBuilder);
  protected form!: FormGroup;
  @Output() public submitEmit = new EventEmitter<ProductStockCreate>();

  protected categories = computed(() => this._productStore.categories())

  ngOnInit() {
    this.initForm();
  }

  // ngAfterViewInit() {
  //   this.dataSource.paginator = this.paginator;
  // }

  initForm() {
    this.form = this.formBuilder.group({
      category: ['', [Validators.required]],
      productName: ['', [Validators.required]],
      quantity: [''],
      reserved: [''],
    });
  }

  onSubmit() {
    if (
      this.form.controls['category'].errors ||
      this.form.controls['productName'].errors ||
      this.form.controls['reserved'].errors ||
      this.form.controls['quantity'].errors
    ) {
      // alert('Unesite podatke');
      return;
    }

    const categoryId = this.form.controls['category'].value;
    const productName = this.form.controls['productName'].value;
    const quantity = this.form.controls['quantity'].value;
    const reserved = this.form.controls['reserved'].value;

    this.submitEmit.emit({ categoryId, productName, quantity, reserved } as ProductStockCreate);
    this.form.reset();
  }

}
