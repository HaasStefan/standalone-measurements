import { Component } from '@angular/core';

@Component({
  selector: 'app-contracts-details',
  templateUrl: './contracts-details.component.html',
  styleUrls: ['./contracts-details.component.css']
})
export class ContractsDetailsComponent {
  contract = {
    id: 1,
    name: 'Service Agreement',
    client: 'ABC Corp',
    status: 'Active',
    value: 50000,
    startDate: '2025-01-01',
    endDate: '2025-12-31',
    description: 'Annual service agreement for IT support and maintenance'
  };

  editContract() {
    console.log('Edit contract clicked');
  }

  deleteContract() {
    console.log('Delete contract clicked');
  }

  back() {
    console.log('Back clicked');
  }
}
