import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { UiModule } from '../ui/ui.module';
import { AddressesModule } from '../addresses/addresses.module';
import { CustomersListComponent } from './customers-list/customers-list.component';

const routes: Routes = [
  { path: 'list', component: CustomersListComponent }
];

@NgModule({
  declarations: [CustomersListComponent],
  imports: [CommonModule, UiModule, AddressesModule, RouterModule.forChild(routes)],
  exports: [CustomersListComponent]
})
export class CustomersModule { }
