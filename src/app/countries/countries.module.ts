import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { UiModule } from '../ui/ui.module';
import { CurrenciesModule } from '../currencies/currencies.module';
import { CountriesListComponent } from './countries-list/countries-list.component';

const routes: Routes = [
  { path: 'list', component: CountriesListComponent }
];

@NgModule({
  declarations: [CountriesListComponent],
  imports: [CommonModule, UiModule, CurrenciesModule, RouterModule.forChild(routes)],
  exports: [CountriesListComponent]
})
export class CountriesModule { }
