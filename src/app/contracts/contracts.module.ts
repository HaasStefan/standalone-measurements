import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { UiModule } from '../ui/ui.module';
import { ContractsListComponent } from './contracts-list/contracts-list.component';
import { ContractsEditComponent } from './contracts-edit/contracts-edit.component';
import { ContractsDetailsComponent } from './contracts-details/contracts-details.component';

const routes: Routes = [
  { path: 'list', component: ContractsListComponent },
  { path: 'edit', component: ContractsEditComponent },
  { path: 'edit/:id', component: ContractsEditComponent },
  { path: 'details/:id', component: ContractsDetailsComponent }
];

@NgModule({
  declarations: [
    ContractsListComponent,
    ContractsEditComponent,
    ContractsDetailsComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    UiModule,
    RouterModule.forChild(routes)
  ]
})
export class ContractsModule { }
