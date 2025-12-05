import { Component } from '@angular/core';

@Component({
  selector: 'app-products-list',
  templateUrl: './products-list.component.html',
  styleUrls: ['./products-list.component.css']
})
export class ProductsListComponent {
  products = [
    { id: 1, name: 'Laptop', category: 'Electronics', price: 1200, stock: 50 },
    { id: 2, name: 'Desk Chair', category: 'Furniture', price: 350, stock: 25 },
    { id: 3, name: 'Monitor', category: 'Electronics', price: 450, stock: 30 }
  ];

  filteredProducts = [...this.products];

  onSearch(searchTerm: string) {
    this.filteredProducts = this.products.filter(product => 
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  onProductClick(product: any) {
    console.log('Product clicked:', product);
  }

  addProduct() {
    console.log('Add product clicked');
  }
}
