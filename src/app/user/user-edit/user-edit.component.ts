import { Component } from '@angular/core';

@Component({
  selector: 'app-user-edit',
  templateUrl: './user-edit.component.html',
  styleUrls: ['./user-edit.component.css']
})
export class UserEditComponent {
  user = {
    name: '',
    email: '',
    role: 'User',
    active: true
  };

  errors: any = {};

  saveUser() {
    console.log('Saving user:', this.user);
  }

  cancel() {
    console.log('Cancel clicked');
  }
}
