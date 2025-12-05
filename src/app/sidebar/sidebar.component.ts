import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/users', label: 'Users', icon: '👥', children: [
      { path: '/users/list', label: 'List' },
      { path: '/users/edit', label: 'Edit' },
      { path: '/users/details', label: 'Details' }
    ]},
    { path: '/contracts', label: 'Contracts', icon: '📄', children: [
      { path: '/contracts/list', label: 'List' },
      { path: '/contracts/edit', label: 'Edit' },
      { path: '/contracts/details', label: 'Details' }
    ]},
    { path: '/claims', label: 'Claims', icon: '📋', children: [
      { path: '/claims/list', label: 'List' },
      { path: '/claims/edit', label: 'Edit' },
      { path: '/claims/details', label: 'Details' }
    ]},
    { path: '/core', label: 'Core', icon: '⚙️', children: [
      { path: '/core/list', label: 'List' },
      { path: '/core/edit', label: 'Edit' },
      { path: '/core/details', label: 'Details' }
    ]},
    { path: '/products', label: 'Products', icon: '📦', children: [
      { path: '/products/list', label: 'List' }
    ]},
    { path: '/orders', label: 'Orders', icon: '🛒', children: [
      { path: '/orders/list', label: 'List' }
    ]},
    { path: '/invoices', label: 'Invoices', icon: '📑', children: [
      { path: '/invoices/list', label: 'List' }
    ]},
    { path: '/payments', label: 'Payments', icon: '💳', children: [
      { path: '/payments/list', label: 'List' }
    ]},
    { path: '/customers', label: 'Customers', icon: '👤', children: [
      { path: '/customers/list', label: 'List' }
    ]}
  ];

  expandedItems: { [key: string]: boolean } = {};

  toggleExpand(path: string) {
    this.expandedItems[path] = !this.expandedItems[path];
  }

  isExpanded(path: string): boolean {
    return this.expandedItems[path] || false;
  }
}
