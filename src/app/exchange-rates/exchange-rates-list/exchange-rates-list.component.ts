import { Component } from '@angular/core';

@Component({
  selector: 'app-exchange-rates-list',
  template: `
    <div class="exchange-rates-list">
      <app-card title="Exchange Rates">
        <p style="font-size: 0.7rem;">Latest exchange rates and conversions</p>
      </app-card>
    </div>
  `,
  styles: ['.exchange-rates-list { padding: 2px; font-size: 0.75rem; }']
})
export class ExchangeRatesListComponent { }
