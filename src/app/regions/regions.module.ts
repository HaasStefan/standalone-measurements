import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { UiModule } from '../ui/ui.module';
import { CountriesModule } from '../countries/countries.module';
import { RegionsListComponent } from './regions-list/regions-list.component';

const routes: Routes = [
  { path: 'list', component: RegionsListComponent }
];

@NgModule({
  declarations: [RegionsListComponent],
  imports: [CommonModule, UiModule, CountriesModule, RouterModule.forChild(routes)],
  exports: [RegionsListComponent]
})
export class RegionsModule { }
