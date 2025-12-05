import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { UiModule } from '../ui/ui.module';
import { RegionsModule } from '../regions/regions.module';
import { LocationsListComponent } from './locations-list/locations-list.component';

const routes: Routes = [
  { path: 'list', component: LocationsListComponent }
];

@NgModule({
  declarations: [LocationsListComponent],
  imports: [CommonModule, UiModule, RegionsModule, RouterModule.forChild(routes)],
  exports: [LocationsListComponent]
})
export class LocationsModule { }
