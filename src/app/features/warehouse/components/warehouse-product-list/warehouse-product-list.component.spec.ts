import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WarehouseProductListComponent } from './warehouse-product-list.component';

describe('WarehouseProductListComponent', () => {
  let component: WarehouseProductListComponent;
  let fixture: ComponentFixture<WarehouseProductListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WarehouseProductListComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(WarehouseProductListComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
