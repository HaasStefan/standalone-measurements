import { Component } from '@angular/core';

@Component({
  selector: 'app-contracts-edit',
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
