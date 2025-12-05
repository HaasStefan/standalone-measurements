import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { UiModule } from '../ui/ui.module';
import { CoreListComponent } from './core-list/core-list.component';
import { CoreEditComponent } from './core-edit/core-edit.component';
import { CoreDetailsComponent } from './core-details/core-details.component';

const routes: Routes = [
  { path: 'list', component: CoreListComponent },
  { path: 'edit', component: CoreEditComponent },
  { path: 'edit/:id', component: CoreEditComponent },
  { path: 'details/:id', component: CoreDetailsComponent }
];

@NgModule({
  declarations: [
    CoreListComponent,
    CoreEditComponent,
    CoreDetailsComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    UiModule,
    RouterModule.forChild(routes)
  ]
})
export class CoreModule { }
