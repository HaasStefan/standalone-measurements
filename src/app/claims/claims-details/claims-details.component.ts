import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from '../../ui/card/card.component';
import { ButtonComponent } from '../../ui/button/button.component';

@Component({
  selector: 'app-claims-details',
  standalone: true,
  imports: [CommonModule, CardComponent, ButtonComponent],
  templateUrl: './claims-details.component.html',
  styleUrls: ['./claims-details.component.css']
})
export class ClaimsDetailsComponent {
  claim = {
    id: 1,
    claimNumber: 'CLM-2025-001',
    claimant: 'John Doe',
    status: 'Under Review',
    amount: 5000,
    date: '2025-12-01',
    description: 'Medical expenses claim for emergency hospital visit',
    submittedDate: '2025-12-01',
    reviewedBy: 'Jane Smith'
  };

  editClaim() {
    console.log('Edit claim clicked');
  }

  approveClaim() {
    console.log('Approve claim clicked');
  }

  rejectClaim() {
    console.log('Reject claim clicked');
  }

  back() {
    console.log('Back clicked');
  }
}
