import { Component } from '@angular/core';

@Component({
  selector: 'app-regions-list',
  template: `
    <div class="regions-list">
      <app-card title="Regions">
        <p>Regional data</p>
        <div class="nested-component">
          <h5>Countries</h5>
          <app-countries-list></app-countries-list>
        </div>
      </app-card>
    </div>
  `,
  styles: ['.regions-list { padding: 2px; } .nested-component { margin-top: 0.3rem; padding-top: 0.3rem; border-top: 1px solid #e9ecef; } h5 { font-size: 0.65rem; margin-bottom: 0.15rem; }']
})
export class RegionsListComponent { }
