import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CardComponent } from '../../ui/card/card.component';
import { ButtonComponent } from '../../ui/button/button.component';
import { FormFieldComponent } from '../../ui/form-field/form-field.component';

@Component({
  selector: 'app-contracts-edit',
  standalone: true,
  imports: [FormsModule, CardComponent, ButtonComponent, FormFieldComponent],
  templateUrl: './contracts-edit.component.html',
  styleUrls: ['./contracts-edit.component.css']
})
export class ContractsEditComponent {
  contract = {
    name: '',
    client: '',
    status: 'Pending',
    value: 0,
    startDate: '',
    endDate: ''
  };

  errors: any = {};

  saveContract() {
    console.log('Saving contract:', this.contract);
  }

  cancel() {
    console.log('Cancel clicked');
  }
}
