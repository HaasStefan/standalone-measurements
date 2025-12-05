import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CardComponent } from '../../ui/card/card.component';
import { ButtonComponent } from '../../ui/button/button.component';
import { FormFieldComponent } from '../../ui/form-field/form-field.component';

@Component({
  selector: 'app-core-edit',
  standalone: true,
  imports: [FormsModule, CardComponent, ButtonComponent, FormFieldComponent],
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
