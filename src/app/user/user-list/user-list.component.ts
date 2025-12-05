import { Component } from '@angular/core';
import { CardComponent } from '../../ui/card/card.component';
import { ListComponent } from '../../ui/list/list.component';
import { FilterComponent } from '../../ui/filter/filter.component';
import { ButtonComponent } from '../../ui/button/button.component';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CardComponent, ListComponent, FilterComponent, ButtonComponent],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent {
  users = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User' },
    { id: 4, name: 'Alice Williams', email: 'alice@example.com', role: 'Manager' }
  ];

  filteredUsers = [...this.users];

  onSearch(searchTerm: string) {
    this.filteredUsers = this.users.filter(user => 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  onUserClick(user: any) {
    console.log('User clicked:', user);
  }

  addUser() {
    console.log('Add user clicked');
  }
}
