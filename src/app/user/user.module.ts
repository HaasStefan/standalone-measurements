import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { UiModule } from '../ui/ui.module';
import { UserListComponent } from './user-list/user-list.component';
import { UserEditComponent } from './user-edit/user-edit.component';
import { UserDetailsComponent } from './user-details/user-details.component';

const routes: Routes = [
  { path: 'list', component: UserListComponent },
  { path: 'edit', component: UserEditComponent },
  { path: 'edit/:id', component: UserEditComponent },
  { path: 'details/:id', component: UserDetailsComponent }
];

@NgModule({
  declarations: [
    UserListComponent,
    UserEditComponent,
    UserDetailsComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    UiModule,
    RouterModule.forChild(routes)
  ]
})
export class UserModule { }
