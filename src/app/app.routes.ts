import { Routes } from '@angular/router';
import { WarehouseComponent } from './features/warehouse/pages/warehouse/warehouse.component';
import { ProductDetailComponent } from './features/warehouse/pages/warehouse/product-detail/product-detail.component';
import { CategoryDetailComponent } from './features/categories/pages/category-detail/category-detail.component';
import { ClientsComponent } from './features/clients/pages/client-list/client-list.component';
import { ClientDetailComponent } from './features/clients/pages/client-detail/client-detail.component';
import { WarehouseDetailComponent } from './features/warehouse/pages/warehouse/warehouse-detail/warehouse-detail.component';

export enum Route {
  Clients = 'clients',
  ClientDetail = 'client-detail',
  Warehouse = 'warehouse',
  WarehouseDetails = 'warehouse-details',
  Categories = 'categories',
  CategoryDetail = 'category-detail',
  Product = 'product',
  Signup = 'signup',
}

export const routes: Routes = [
  {
    path: Route.Clients,
    component: ClientsComponent,
    // canActivate: [() => inject(GuardService).canActivateScheduler()]
  },
  {
    path: Route.ClientDetail + '/:id',
    component: ClientDetailComponent,
    // canActivate: [() => inject(GuardService).canActivateScheduler()]
  },
  {
    path: Route.Warehouse,
    component: WarehouseComponent,
    // canActivate: [() => inject(GuardService).canActivateScheduler()]
    children: [
      {
        path: '',
        component: WarehouseDetailComponent
        // canActivate: [() => inject(GuardService).canActivateScheduler()]
      },
      {
        path: Route.Product + '/:id',
        component: ProductDetailComponent,
        // canActivate: [() => inject(GuardService).canActivateScheduler()]
      },
    ],
  },
  {
    path:`${Route.Categories}/${Route.CategoryDetail}` + '/:id',
    component: CategoryDetailComponent,
  },
  // {
  //   path: Route.Categories,
  //   component: CategoriesComponent,
  //   children: [
  //     {
  //       path: '',
  //       component: CategoriesComponent,
  //     },
  //     {
  //       path: Route.CategoryDetail + '/:id',
  //       component: CategoryDetailComponent,
  //     },
  //   ],
  // },
];
