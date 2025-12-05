import { Component } from '@angular/core';

@Component({
  selector: 'app-orders-list',
  templateUrl: './orders-list.component.html',
  styleUrls: ['./orders-list.component.css']
})
export class OrdersListComponent {
  orders = [
    { id: 1, orderNumber: 'ORD-001', customer: 'John Doe', total: 1500, status: 'Pending' },
    { id: 2, orderNumber: 'ORD-002', customer: 'Jane Smith', total: 800, status: 'Shipped' }
  ];

  filteredOrders = [...this.orders];

  onSearch(searchTerm: string) {
    this.filteredOrders = this.orders.filter(order => 
      order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }
}
