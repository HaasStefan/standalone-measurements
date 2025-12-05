import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CardComponent } from '../../ui/card/card.component';
import { ButtonComponent } from '../../ui/button/button.component';
import { FormFieldComponent } from '../../ui/form-field/form-field.component';

@Component({
  selector: 'app-claims-edit',
  standalone: true,
  imports: [FormsModule, CardComponent, ButtonComponent, FormFieldComponent],
  templateUrl: './claims-edit.component.html',
  styleUrls: ['./claims-edit.component.css']
})
export class ClaimsEditComponent {
  claim = {
    claimNumber: '',
    claimant: '',
    status: 'Pending',
    amount: 0,
    description: '',
    date: ''
  };

  errors: any = {};

  saveClaim() {
    console.log('Saving claim:', this.claim);
  }

  cancel() {
    console.log('Cancel clicked');
  }
}
