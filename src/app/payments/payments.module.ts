import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { UiModule } from '../ui/ui.module';
import { CustomersModule } from '../customers/customers.module';
import { PaymentsListComponent } from './payments-list/payments-list.component';

const routes: Routes = [
  { path: 'list', component: PaymentsListComponent }
];

@NgModule({
  declarations: [PaymentsListComponent],
  imports: [CommonModule, UiModule, CustomersModule, RouterModule.forChild(routes)],
  exports: [PaymentsListComponent]
})
export class PaymentsModule { }
