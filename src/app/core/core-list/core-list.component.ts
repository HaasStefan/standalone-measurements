import { Component } from '@angular/core';
import { CardComponent } from '../../ui/card/card.component';
import { ListComponent } from '../../ui/list/list.component';
import { FilterComponent } from '../../ui/filter/filter.component';
import { ButtonComponent } from '../../ui/button/button.component';

@Component({
  selector: 'app-core-list',
  standalone: true,
  imports: [CardComponent, ListComponent, FilterComponent, ButtonComponent],
  templateUrl: './core-list.component.html',
  styleUrls: ['./core-list.component.css']
})
export class CoreListComponent {
  items = [
    { id: 1, name: 'System Configuration', type: 'Config', lastModified: '2025-12-05' },
    { id: 2, name: 'Database Settings', type: 'Config', lastModified: '2025-12-04' },
    { id: 3, name: 'API Endpoints', type: 'Integration', lastModified: '2025-12-03' },
    { id: 4, name: 'Security Settings', type: 'Security', lastModified: '2025-12-02' }
  ];

  filteredItems = [...this.items];

  onSearch(searchTerm: string) {
    this.filteredItems = this.items.filter(item => 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.type.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  onItemClick(item: any) {
    console.log('Item clicked:', item);
  }

  addItem() {
    console.log('Add item clicked');
  }
}
