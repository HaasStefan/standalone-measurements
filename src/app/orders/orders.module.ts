import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { UiModule } from '../ui/ui.module';
import { InvoicesModule } from '../invoices/invoices.module';
import { OrdersListComponent } from './orders-list/orders-list.component';
import { OrdersEditComponent } from './orders-edit/orders-edit.component';
import { OrdersDetailsComponent } from './orders-details/orders-details.component';

const routes: Routes = [
  { path: 'list', component: OrdersListComponent },
  { path: 'edit', component: OrdersEditComponent },
  { path: 'edit/:id', component: OrdersEditComponent },
  { path: 'details/:id', component: OrdersDetailsComponent }
];

@NgModule({
  declarations: [
    OrdersListComponent,
    OrdersEditComponent,
    OrdersDetailsComponent
  ],
  imports: [
    CommonModule,
    UiModule,
    InvoicesModule,
    RouterModule.forChild(routes)
  ],
  exports: [
    OrdersListComponent,
    OrdersEditComponent,
    OrdersDetailsComponent
  ]
})
export class OrdersModule { }
