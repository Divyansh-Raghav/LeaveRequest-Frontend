import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.component.html'
})
export class HomeComponent {

  constructor(private router: Router) { }

  navigateToUsers(): void {
    this.router.navigate(['/users']);
  }

  navigateToServiceRequests(): void {
    this.router.navigate(['/service-requests']);
  }
}
