import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from '../../ui/card/card.component';
import { ButtonComponent } from '../../ui/button/button.component';

@Component({
  selector: 'app-contracts-details',
  standalone: true,
  imports: [CommonModule, CardComponent, ButtonComponent],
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
