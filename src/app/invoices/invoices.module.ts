import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { UiModule } from '../ui/ui.module';
import { PaymentsModule } from '../payments/payments.module';
import { InvoicesListComponent } from './invoices-list/invoices-list.component';

const routes: Routes = [
  { path: 'list', component: InvoicesListComponent }
];

@NgModule({
  declarations: [InvoicesListComponent],
  imports: [CommonModule, UiModule, PaymentsModule, RouterModule.forChild(routes)],
  exports: [InvoicesListComponent]
})
export class InvoicesModule { }
