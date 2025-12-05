import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  
  // User routes
  { 
    path: 'users', 
    loadChildren: () => import('./user/user.module').then(m => m.UserModule)
  },
  
  // Contracts routes
  { 
    path: 'contracts', 
    loadChildren: () => import('./contracts/contracts.module').then(m => m.ContractsModule)
  },
  
  // Claims routes
  { 
    path: 'claims', 
    loadChildren: () => import('./claims/claims.module').then(m => m.ClaimsModule)
  },
  
  // Core routes
  { 
    path: 'core', 
    loadChildren: () => import('./core/core.module').then(m => m.CoreModule)
  }
];
