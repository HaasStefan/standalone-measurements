import { Component } from '@angular/core';

@Component({
  selector: 'app-claims-edit',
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
