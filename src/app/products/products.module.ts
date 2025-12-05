import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { UiModule } from '../ui/ui.module';
import { OrdersModule } from '../orders/orders.module';
import { ProductsListComponent } from './products-list/products-list.component';
import { ProductsEditComponent } from './products-edit/products-edit.component';
import { ProductsDetailsComponent } from './products-details/products-details.component';

const routes: Routes = [
  { path: 'list', component: ProductsListComponent },
  { path: 'edit', component: ProductsEditComponent },
  { path: 'edit/:id', component: ProductsEditComponent },
  { path: 'details/:id', component: ProductsDetailsComponent }
];

@NgModule({
  declarations: [
    ProductsListComponent,
    ProductsEditComponent,
    ProductsDetailsComponent
  ],
  imports: [
    CommonModule,
    UiModule,
    OrdersModule,
    RouterModule.forChild(routes)
  ],
  exports: [
    ProductsListComponent,
    ProductsEditComponent,
    ProductsDetailsComponent
  ]
})
export class ProductsModule { }
