import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  isLoggedIn = true; // Replace with your real auth check

  constructor(private router: Router) {}

  logout(): void {
    this.isLoggedIn = false;
    this.router.navigate(['/login']);
  }

  editProfile(): void {
    this.router.navigate(['/edit-profile']);
  }

  goToCart(): void {
    this.router.navigate(['/cart']);
  }
}
