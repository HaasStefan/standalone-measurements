import { Component } from '@angular/core';

@Component({
  selector: 'app-countries-list',
  template: `
    <div class="countries-list">
      <app-card title="Countries">
        <p>Country list</p>
        <div class="nested-component">
          <h5>Currencies</h5>
          <app-currencies-list></app-currencies-list>
        </div>
      </app-card>
    </div>
  `,
  styles: ['.countries-list { padding: 2px; } .nested-component { margin-top: 0.25rem; padding-top: 0.25rem; border-top: 1px solid #e9ecef; } h5 { font-size: 0.6rem; margin-bottom: 0.1rem; }']
})
export class CountriesListComponent { }
