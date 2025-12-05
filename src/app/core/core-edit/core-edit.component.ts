import { Component } from '@angular/core';

@Component({
  selector: 'app-core-edit',
  templateUrl: './core-edit.component.html',
  styleUrls: ['./core-edit.component.css']
})
export class CoreEditComponent {
  config = {
    name: '',
    type: 'Config',
    value: '',
    enabled: true
  };

  errors: any = {};

  saveConfig() {
    console.log('Saving config:', this.config);
  }

  cancel() {
    console.log('Cancel clicked');
  }
}
