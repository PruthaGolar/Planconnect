import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';

// import { ChangeDetectorRef } from '@angular/core';


// ── DATA INTERFACES ─────────────────────────────────────────

export interface EventCategory {
  eventCategoryId: number;
  name: string;
  description?: string;
}

export interface Vendor {
  vendorId: number;
  name: string;
  description: string;
  contactInfo: string;
  location: string;
}

export interface VendorService {
  vendorServicesId: number;
  serviceName: string;
  serviceDescription: string;
  price: number;
  selected?: boolean;
}

// Payload sent when creating a booking (omits server-generated fields)
export interface CreateBookingRequest {
  eventCategoryId: number;
  userId: number;
  vendorId: number;
  expectedAmount: number;
  bookingDate: string;
  bookingStatus: string;
  updatedAt?: string;
}

// Full booking request returned by the API
export interface BookingRequest {
  bookingId: number;
  eventCategoryId: number;
  eventCategory: any;    // replace `any` with real type when available
  userId: number;
  user: any;             // replace `any` with real type when available
  vendorId: number;
  vendor: any;           // replace `any` with real type when available
  bookingAmount: number;
  expectedAmount: number;
  createdAt: string;
  updatedAt: string;
  bookingDate: string;
  bookingStatus: string;
  payments: any;         // replace `any` with real type when available
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly cartBaseUrl    = 'http://localhost:5239/api/Cart';
  private readonly bookingBaseUrl = 'http://localhost:5239/api/BookingRequest';

  // in-memory store for “Add to Cart” vendor services
  private _vendorServices$ = new BehaviorSubject<VendorService[]>([]);
  readonly vendorServices$ = this._vendorServices$.asObservable();

  constructor(private http: HttpClient,
    // private cd: ChangeDetectorRef
  ) {}

  // ── CART HTTP FETCHERS ────────────────────────────────────
  categories: EventCategory[] = [];

  getCategoryName(id: number): string {
    return this.categories.find(c => c.eventCategoryId === id)?.name || id.toString();
  }
  
  getEventCategories(): Observable<EventCategory[]> {
    return this.http.get<EventCategory[]>(
      `${this.cartBaseUrl}/events-categories`
    );
  }

  getEventById(eventId: number): Observable<EventCategory> {
    return this.http.get<EventCategory>(
      `${this.cartBaseUrl}/events/${eventId}`
    );
  }

  getVendorsByEvent(eventId: number): Observable<Vendor[]> {
    return this.http.get<Vendor[]>(
      `${this.cartBaseUrl}/vendors/byevent/${eventId}`
    );
  }

  getAllVendors(): Observable<Vendor[]> {
    return this.http.get<Vendor[]>(`${this.cartBaseUrl}/vendors`);
  }

  getServicesByVendor(
    vendorId: number
  ): Observable<VendorService[]> {
    return this.http.get<VendorService[]>(
      `${this.cartBaseUrl}/VendorServices/${vendorId}`
    );
  }

  // ── BOOKING REQUEST ENDPOINTS ─────────────────────────────

  /**
   * Fetch all bookings for a given userId via query param.
   */
  getByUserId(userId: number): Observable<BookingRequest[]> {
    const params = new HttpParams().set('userId', userId.toString());
    return this.http.get<BookingRequest[]>(
      `${this.bookingBaseUrl}/userId`,
      { params }
    );
  }

  /**
   * Create a new booking. Server will generate missing fields.
   */
  createBookingRequest(
    payload: CreateBookingRequest
  ): Observable<BookingRequest> {
    return this.http.post<BookingRequest>(
      `${this.bookingBaseUrl}/create`,
      payload
    );
  }

  /**
   * Bundles selected services under one booking.
   */
  bookVendorServices(
    vendorId: number,
    services: VendorService[]
  ): Observable<any> {
    const serviceIds = services.map(s => s.vendorServicesId);
    return this.http.post(
      `${this.cartBaseUrl}/Booking/book`,
      { vendorId, services: serviceIds }
    );
  }

  // ── IN-MEMORY CART ACTIONS ────────────────────────────────

  addVendorServices(services: VendorService[]) {
    this._vendorServices$.next([
      ...this._vendorServices$.value,
      ...services
    ]);
  }

  removeVendorService(service: VendorService) {
    this._vendorServices$.next(
      this._vendorServices$.value.filter(
        s => s.vendorServicesId !== service.vendorServicesId
      )
    );
  }

  clearVendorServices() {
    this._vendorServices$.next([]);
  }
  deleteBookingRequest(id: number): Observable<string> {
    return this.http.delete(
      `${this.bookingBaseUrl}/delete?Id=${id}`,
      { responseType: 'text' }         // ← return type is text
    );
}
}


