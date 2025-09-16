import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
  CartService,
  Vendor,
  VendorService
} from '../services/cart.service';

@Component({
  selector: 'app-vendor',
  standalone:false,
  templateUrl: './vendor.component.html',
  styleUrls: ['./vendor.component.css']
})
export class VendorComponent implements OnInit {
  eventId!: number;
  eventName = '';
  vendors: Vendor[] = [];
  selectedVendor: Vendor | null = null;
  selectedVendorServices: VendorService[] = [];

  constructor(
    private cartService: CartService,
    private route: ActivatedRoute,
    private router: Router  
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.eventId = Number(params.get('id'));
      if (this.eventId) {
        this.loadEventName();
        this.loadVendors();
      }
    });
  }

  loadEventName() {
    this.cartService.getEventById(this.eventId).subscribe(
      evt => this.eventName = evt.name || '',
      _ => this.eventName = 'Unknown Event'
    );
  }

  loadVendors() {
    this.cartService.getVendorsByEvent(this.eventId).subscribe(vs => {
      this.vendors = Array.isArray(vs) ? vs : [];
    });
  }

  viewServices(vendor: Vendor) {
    this.selectedVendor = vendor;
    this.cartService.getServicesByVendor(vendor.vendorId).subscribe(res => {
      this.selectedVendorServices = Array.isArray(res) ? res : [res];
      // reset any previous 'selected'
      this.selectedVendorServices.forEach(s => s.selected = false);
    });
  }

  addToCart(vendor: Vendor) {
    const selected = this.selectedVendorServices.filter(s => s.selected);
    if (!selected.length) {
      return alert('Select at least one service');
    }

    // 1) push into in-memory cart
    this.cartService.addVendorServices(selected);

    // 2) persist booking request
    const total = selected.reduce((sum, s) => sum + s.price, 0);
    const bookingPayload = {
      eventCategoryId: this.eventId,
      userId: 1,  // TODO: replace with real user ID
      vendorId: vendor.vendorId,
      expectedAmount: total,
      updatedAt: new Date().toISOString(),
      bookingStatus: 'Pending',
      bookingDate: new Date().toISOString()
    };
    this.cartService.createBookingRequest(bookingPayload).subscribe({
      next: () => alert('Added to cart and saved on server!'),
      error: () => alert('Added locally, but failed to persist.')
    });
  }
  goBack() {
    this.router.navigate(['/user-dashboard']); // 👈 change '/events' to wherever "Back" should lead
  }
  
  logout() {
    // Example: clear local storage/session and redirect to login
    localStorage.clear();
    this.router.navigate(['/login']);
  }
  goToCart() {
    this.router.navigate(['/cart']); 
  }

}