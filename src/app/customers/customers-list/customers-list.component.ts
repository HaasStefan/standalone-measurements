import { Component } from '@angular/core';

@Component({
  selector: 'app-customers-list',
  template: `
    <div class="customers-list">
      <app-card title="Customers">
        <p>Customer information</p>
        <div class="nested-component">
          <h5>Addresses</h5>
          <app-addresses-list></app-addresses-list>
        </div>
      </app-card>
    </div>
  `,
  styles: ['.customers-list { padding: 5px; } .nested-component { margin-top: 0.6rem; padding-top: 0.6rem; border-top: 1px solid #e9ecef; } h5 { font-size: 0.8rem; margin-bottom: 0.3rem; }']
})
export class CustomersListComponent { }
