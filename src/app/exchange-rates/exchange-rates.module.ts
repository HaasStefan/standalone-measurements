import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { UiModule } from '../ui/ui.module';
import { ExchangeRatesListComponent } from './exchange-rates-list/exchange-rates-list.component';

const routes: Routes = [
  { path: 'list', component: ExchangeRatesListComponent }
];

@NgModule({
  declarations: [ExchangeRatesListComponent],
  imports: [CommonModule, UiModule, RouterModule.forChild(routes)],
  exports: [ExchangeRatesListComponent]
})
export class ExchangeRatesModule { }
