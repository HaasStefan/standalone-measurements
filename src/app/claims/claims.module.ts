import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { UiModule } from '../ui/ui.module';
import { ClaimsListComponent } from './claims-list/claims-list.component';
import { ClaimsEditComponent } from './claims-edit/claims-edit.component';
import { ClaimsDetailsComponent } from './claims-details/claims-details.component';

const routes: Routes = [
  { path: 'list', component: ClaimsListComponent },
  { path: 'edit', component: ClaimsEditComponent },
  { path: 'edit/:id', component: ClaimsEditComponent },
  { path: 'details/:id', component: ClaimsDetailsComponent }
];

@NgModule({
  declarations: [
    ClaimsListComponent,
    ClaimsEditComponent,
    ClaimsDetailsComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    UiModule,
    RouterModule.forChild(routes)
  ]
})
export class ClaimsModule { }
