import { Component } from '@angular/core';

// the main shell -> navbar on top, the current page (router-outlet) below it
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'angularapp';
}
