import { Component } from '@angular/core';
import { CardComponent } from '../../ui/card/card.component';
import { ListComponent } from '../../ui/list/list.component';
import { FilterComponent } from '../../ui/filter/filter.component';
import { ButtonComponent } from '../../ui/button/button.component';

@Component({
  selector: 'app-contracts-list',
  standalone: true,
  imports: [CardComponent, ListComponent, FilterComponent, ButtonComponent],
  templateUrl: './contracts-list.component.html',
  styleUrls: ['./contracts-list.component.css']
})
export class ContractsListComponent {
  contracts = [
    { id: 1, name: 'Service Agreement', client: 'ABC Corp', status: 'Active', value: 50000 },
    { id: 2, name: 'Maintenance Contract', client: 'XYZ Ltd', status: 'Pending', value: 25000 },
    { id: 3, name: 'Consulting Agreement', client: 'Tech Innovations', status: 'Active', value: 75000 },
    { id: 4, name: 'Support Contract', client: 'Global Systems', status: 'Expired', value: 30000 }
  ];

  filteredContracts = [...this.contracts];

  onSearch(searchTerm: string) {
    this.filteredContracts = this.contracts.filter(contract => 
      contract.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contract.client.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  onContractClick(contract: any) {
    console.log('Contract clicked:', contract);
  }

  addContract() {
    console.log('Add contract clicked');
  }
}
