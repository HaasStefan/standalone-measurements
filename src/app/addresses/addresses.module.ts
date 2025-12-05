import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { UiModule } from '../ui/ui.module';
import { LocationsModule } from '../locations/locations.module';
import { AddressesListComponent } from './addresses-list/addresses-list.component';

const routes: Routes = [
  { path: 'list', component: AddressesListComponent }
];

@NgModule({
  declarations: [AddressesListComponent],
  imports: [CommonModule, UiModule, LocationsModule, RouterModule.forChild(routes)],
  exports: [AddressesListComponent]
})
export class AddressesModule { }
