import { Component } from '@angular/core';

@Component({
  selector: 'app-locations-list',
  template: `
    <div class="locations-list">
      <app-card title="Locations">
        <p>Geographic locations</p>
        <div class="nested-component">
          <h5>Regions</h5>
          <app-regions-list></app-regions-list>
        </div>
      </app-card>
    </div>
  `,
  styles: ['.locations-list { padding: 3px; } .nested-component { margin-top: 0.4rem; padding-top: 0.4rem; border-top: 1px solid #e9ecef; } h5 { font-size: 0.7rem; margin-bottom: 0.2rem; }']
})
export class LocationsListComponent { }
