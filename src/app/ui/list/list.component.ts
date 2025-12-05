import { Component, Input, Output, EventEmitter, ContentChild, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListComponent {
  @Input() items: any[] = [];
  @Input() loading = false;
  @Input() emptyMessage = 'No items to display';
  @Output() itemClick = new EventEmitter<any>();
  
  @ContentChild('itemTemplate') itemTemplate?: TemplateRef<any>;

  onItemClick(item: any) {
    this.itemClick.emit(item);
  }
}
