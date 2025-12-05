import { Component } from '@angular/core';

@Component({
  selector: 'app-payments-list',
  template: `
    <div class="payments-list">
      <app-card title="Payments">
        <p>Payment transactions</p>
        <div class="nested-component">
          <h5>Customers</h5>
          <app-customers-list></app-customers-list>
        </div>
      </app-card>
    </div>
  `,
  styles: ['.payments-list { padding: 6px; } .nested-component { margin-top: 0.75rem; padding-top: 0.75rem; border-top: 1px solid #e9ecef; } h5 { font-size: 0.85rem; margin-bottom: 0.4rem; }']
})
export class PaymentsListComponent { }
