import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { UiModule } from '../ui/ui.module';
import { ExchangeRatesModule } from '../exchange-rates/exchange-rates.module';
import { CurrenciesListComponent } from './currencies-list/currencies-list.component';

const routes: Routes = [
  { path: 'list', component: CurrenciesListComponent }
];

@NgModule({
  declarations: [CurrenciesListComponent],
  imports: [CommonModule, UiModule, ExchangeRatesModule, RouterModule.forChild(routes)],
  exports: [CurrenciesListComponent]
})
export class CurrenciesModule { }
