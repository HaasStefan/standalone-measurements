import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardComponent } from './card/card.component';
import { ListComponent } from './list/list.component';
import { FilterComponent } from './filter/filter.component';
import { ButtonComponent } from './button/button.component';
import { FormFieldComponent } from './form-field/form-field.component';

@NgModule({
  declarations: [
    CardComponent,
    ListComponent,
    FilterComponent,
    ButtonComponent,
    FormFieldComponent
  ],
  imports: [
    CommonModule,
    FormsModule
  ],
  exports: [
    CardComponent,
    ListComponent,
    FilterComponent,
    ButtonComponent,
    FormFieldComponent
  ]
})
export class UiModule { }
