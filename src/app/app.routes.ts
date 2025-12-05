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
  },
  
  // Products routes
  { 
    path: 'products', 
    loadChildren: () => import('./products/products.module').then(m => m.ProductsModule)
  },
  
  // Orders routes
  { 
    path: 'orders', 
    loadChildren: () => import('./orders/orders.module').then(m => m.OrdersModule)
  },
  
  // Invoices routes
  { 
    path: 'invoices', 
    loadChildren: () => import('./invoices/invoices.module').then(m => m.InvoicesModule)
  },
  
  // Payments routes
  { 
    path: 'payments', 
    loadChildren: () => import('./payments/payments.module').then(m => m.PaymentsModule)
  },
  
  // Customers routes
  { 
    path: 'customers', 
    loadChildren: () => import('./customers/customers.module').then(m => m.CustomersModule)
  },
  
  // Addresses routes
  { 
    path: 'addresses', 
    loadChildren: () => import('./addresses/addresses.module').then(m => m.AddressesModule)
  },
  
  // Locations routes
  { 
    path: 'locations', 
    loadChildren: () => import('./locations/locations.module').then(m => m.LocationsModule)
  },
  
  // Regions routes
  { 
    path: 'regions', 
    loadChildren: () => import('./regions/regions.module').then(m => m.RegionsModule)
  },
  
  // Countries routes
  { 
    path: 'countries', 
    loadChildren: () => import('./countries/countries.module').then(m => m.CountriesModule)
  },
  
  // Currencies routes
  { 
    path: 'currencies', 
    loadChildren: () => import('./currencies/currencies.module').then(m => m.CurrenciesModule)
  },
  
  // Exchange Rates routes
  { 
    path: 'exchange-rates', 
    loadChildren: () => import('./exchange-rates/exchange-rates.module').then(m => m.ExchangeRatesModule)
  }
];
