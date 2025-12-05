import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from '../../ui/card/card.component';
import { ButtonComponent } from '../../ui/button/button.component';

@Component({
  selector: 'app-user-details',
  standalone: true,
  imports: [CommonModule, CardComponent, ButtonComponent],
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.css']
})
export class UserDetailsComponent {
  user = {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    role: 'Admin',
    active: true,
    createdAt: '2025-01-15',
    lastLogin: '2025-12-05 10:30 AM'
  };

  editUser() {
    console.log('Edit user clicked');
  }

  deleteUser() {
    console.log('Delete user clicked');
  }

  back() {
    console.log('Back clicked');
  }
}
