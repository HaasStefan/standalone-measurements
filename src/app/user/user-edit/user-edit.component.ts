import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CardComponent } from '../../ui/card/card.component';
import { ButtonComponent } from '../../ui/button/button.component';
import { FormFieldComponent } from '../../ui/form-field/form-field.component';

@Component({
  selector: 'app-user-edit',
  standalone: true,
  imports: [FormsModule, CardComponent, ButtonComponent, FormFieldComponent],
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
