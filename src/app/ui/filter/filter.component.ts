import { Component, Output, EventEmitter, Input } from '@angular/core';

@Component({
  selector: 'app-filter',
  templateUrl: './filter.component.html',
  styleUrls: ['./filter.component.css']
})
export class FilterComponent {
  @Input() placeholder = 'Search...';
  @Input() showFilters = true;
  @Output() searchChange = new EventEmitter<string>();
  @Output() filterChange = new EventEmitter<any>();

  searchTerm = '';
  activeFilters: any = {};

  onSearchChange() {
    this.searchChange.emit(this.searchTerm);
  }

  clearSearch() {
    this.searchTerm = '';
    this.onSearchChange();
  }

  onFilterChange() {
    this.filterChange.emit(this.activeFilters);
  }
}
