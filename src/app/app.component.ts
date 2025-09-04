import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
  <div class="container">
    <h1>Internal Screen Share (Angular 13)</h1>
    <router-outlet></router-outlet>
  </div>
  `
})
export class AppComponent {}

