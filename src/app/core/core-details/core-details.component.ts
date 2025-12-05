import { Component } from '@angular/core';
import { CardComponent } from '../../ui/card/card.component';
import { ButtonComponent } from '../../ui/button/button.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-core-details',
  standalone: true,
  imports: [CommonModule, CardComponent, ButtonComponent],
  templateUrl: './core-details.component.html',
  styleUrls: ['./core-details.component.css']
})
export class CoreDetailsComponent {
  config = {
    id: 1,
    name: 'System Configuration',
    type: 'Config',
    value: 'max_users=1000;timeout=3600;cache_enabled=true',
    enabled: true,
    lastModified: '2025-12-05',
    modifiedBy: 'Admin User'
  };

  editConfig() {
    console.log('Edit config clicked');
  }

  deleteConfig() {
    console.log('Delete config clicked');
  }

  back() {
    console.log('Back clicked');
  }
}
