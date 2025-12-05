import { Component } from '@angular/core';

@Component({
  selector: 'app-currencies-list',
  template: `
    <div class="currencies-list">
      <app-card title="Currencies">
        <p>Currency codes: USD, EUR, GBP, JPY, CAD</p>
        <div class="nested-component">
          <h5>Exchange Rates</h5>
          <app-exchange-rates-list></app-exchange-rates-list>
        </div>
      </app-card>
    </div>
  `,
  styles: ['.currencies-list { padding: 2px; } .nested-component { margin-top: 0.2rem; padding-top: 0.2rem; border-top: 1px solid #e9ecef; } h5 { font-size: 0.55rem; margin-bottom: 0.1rem; }']
})
export class CurrenciesListComponent { }
