import { Component } from '@angular/core';

@Component({
  selector: 'app-addresses-list',
  template: `
    <div class="addresses-list">
      <app-card title="Addresses">
        <p>Address records</p>
        <div class="nested-component">
          <h5>Locations</h5>
          <app-locations-list></app-locations-list>
        </div>
      </app-card>
    </div>
  `,
  styles: ['.addresses-list { padding: 4px; } .nested-component { margin-top: 0.5rem; padding-top: 0.5rem; border-top: 1px solid #e9ecef; } h5 { font-size: 0.75rem; margin-bottom: 0.25rem; }']
})
export class AddressesListComponent { }
