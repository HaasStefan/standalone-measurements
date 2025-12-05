import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  
  // User routes
  { 
    path: 'users/list', 
    loadComponent: () => import('./user/user-list/user-list.component').then(m => m.UserListComponent)
  },
  { 
    path: 'users/edit', 
    loadComponent: () => import('./user/user-edit/user-edit.component').then(m => m.UserEditComponent)
  },
  { 
    path: 'users/details', 
    loadComponent: () => import('./user/user-details/user-details.component').then(m => m.UserDetailsComponent)
  },
  
  // Contracts routes
  { 
    path: 'contracts/list', 
    loadComponent: () => import('./contracts/contracts-list/contracts-list.component').then(m => m.ContractsListComponent)
  },
  { 
    path: 'contracts/edit', 
    loadComponent: () => import('./contracts/contracts-edit/contracts-edit.component').then(m => m.ContractsEditComponent)
  },
  { 
    path: 'contracts/details', 
    loadComponent: () => import('./contracts/contracts-details/contracts-details.component').then(m => m.ContractsDetailsComponent)
  },
  
  // Claims routes
  { 
    path: 'claims/list', 
    loadComponent: () => import('./claims/claims-list/claims-list.component').then(m => m.ClaimsListComponent)
  },
  { 
    path: 'claims/edit', 
    loadComponent: () => import('./claims/claims-edit/claims-edit.component').then(m => m.ClaimsEditComponent)
  },
  { 
    path: 'claims/details', 
    loadComponent: () => import('./claims/claims-details/claims-details.component').then(m => m.ClaimsDetailsComponent)
  },
  
  // Core routes
  { 
    path: 'core/list', 
    loadComponent: () => import('./core/core-list/core-list.component').then(m => m.CoreListComponent)
  },
  { 
    path: 'core/edit', 
    loadComponent: () => import('./core/core-edit/core-edit.component').then(m => m.CoreEditComponent)
  },
  { 
    path: 'core/details', 
    loadComponent: () => import('./core/core-details/core-details.component').then(m => m.CoreDetailsComponent)
  }
];
