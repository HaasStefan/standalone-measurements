import { Component } from '@angular/core';

@Component({
  selector: 'app-invoices-list',
  template: `
    <div class="invoices-list">
      <app-card title="Invoices">
        <p>Invoice list</p>
        <div class="nested-component">
          <h5>Payment Records</h5>
          <app-payments-list></app-payments-list>
        </div>
      </app-card>
    </div>
  `,
  styles: ['.invoices-list { padding: 8px; } .nested-component { margin-top: 1rem; padding-top: 1rem; border-top: 1px solid #e9ecef; } h5 { font-size: 0.9rem; margin-bottom: 0.5rem; }']
})
export class InvoicesListComponent { }
