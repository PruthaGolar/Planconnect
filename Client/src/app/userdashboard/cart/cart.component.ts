// src/app/userdashboard/cart/cart.component.ts

import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { CartService, VendorService, BookingRequest } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  private readonly userId: number = 1;

  bookings: BookingRequest[] = [];

  constructor(
    private router: Router,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.loadUserBookings();
  }

  loadUserBookings(): void {
    this.cartService.getByUserId(this.userId).subscribe({
      next: (resp: BookingRequest[]) => {
        this.bookings = resp;
  
        // Fetch all event categories
        this.cartService.getEventCategories().subscribe({
          next: (categories: any[]) => {
            this.bookings.forEach(b => {
              b.eventCategory = categories.find(c => 
                c.eventCategoryId === b.eventCategoryId || c.id === b.eventCategoryId
              );
            });
          }
        });

        // Fetch all vendors
        this.cartService.getAllVendors().subscribe({
          next: (vendors: any[]) => {
            this.bookings.forEach(b => {
              b.vendor = vendors.find(v => 
                v.vendorId === b.vendorId || v.id === b.vendorId
              );
            });
          }
        });

        console.log(this.bookings);
      },
      error: (err: any) => console.error('Error loading bookings:', err)
    });
  }

  getBookingsTotal(): number {
    return this.bookings.reduce((sum, b) => sum + (b.expectedAmount || 0), 0);
  }

  returnToBooking(): void {
    this.router.navigate(['user-dashboard']);
  }

  goToPayments(): void {
    const total = this.getBookingsTotal();
    this.router.navigate(['/payments'], { queryParams: { amount: total } });
  }

  removeBooking(booking: BookingRequest): void {
    this.cartService.deleteBookingRequest(booking.bookingId).subscribe({
      next: () => this.bookings = this.bookings.filter(b => b !== booking),
      error: err => console.error(err)
    });
  }
}
