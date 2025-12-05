import { Component } from '@angular/core';
import { CardComponent } from '../../ui/card/card.component';
import { ListComponent } from '../../ui/list/list.component';
import { FilterComponent } from '../../ui/filter/filter.component';
import { ButtonComponent } from '../../ui/button/button.component';

@Component({
  selector: 'app-claims-list',
  standalone: true,
  imports: [CardComponent, ListComponent, FilterComponent, ButtonComponent],
  templateUrl: './claims-list.component.html',
  styleUrls: ['./claims-list.component.css']
})
export class ClaimsListComponent {
  claims = [
    { id: 1, claimNumber: 'CLM-2025-001', claimant: 'John Doe', status: 'Pending', amount: 5000 },
    { id: 2, claimNumber: 'CLM-2025-002', claimant: 'Jane Smith', status: 'Approved', amount: 3500 },
    { id: 3, claimNumber: 'CLM-2025-003', claimant: 'Bob Johnson', status: 'Rejected', amount: 7000 },
    { id: 4, claimNumber: 'CLM-2025-004', claimant: 'Alice Williams', status: 'Under Review', amount: 4200 }
  ];

  filteredClaims = [...this.claims];

  onSearch(searchTerm: string) {
    this.filteredClaims = this.claims.filter(claim => 
      claim.claimNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      claim.claimant.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  onClaimClick(claim: any) {
    console.log('Claim clicked:', claim);
  }

  addClaim() {
    console.log('Add claim clicked');
  }
}
