import { Component } from '@angular/core';

@Component({
  selector: 'app-products-details',
  template: '<div class="products-details"><app-card title="Product Details"><p>Product details information</p></app-card></div>',
  styles: ['.products-details { padding: 20px; }']
})
export class ProductsDetailsComponent { }
