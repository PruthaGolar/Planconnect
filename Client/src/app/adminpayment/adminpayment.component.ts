import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface Payment {
  paymentId: number;
  userId: number;
  amount: number;
  paidAt: string;        // backend sends DateTime -> string
  isSuccessful: boolean; // backend boolean
}

@Component({
  selector: 'app-adminpayment',
  standalone: false,
  templateUrl: './adminpayment.component.html',
  styleUrls: ['./adminpayment.component.css']
})
export class AdminPaymentComponent implements OnInit {
  payments: Payment[] = [];
  filteredPayments: Payment[] = [];
  loading = false;
  error = '';

  // filter inputs
  day: number | null = null;
  month: number | null = null;
  year: number | null = null;

  // 🚨 store deleted IDs persistently
  deletedIds: number[] = JSON.parse(localStorage.getItem('deletedIds') || '[]');

  private apiUrl = 'http://localhost:5239/api/payments';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadAllPayments();
  }

  loadAllPayments(): void {
    this.loading = true;
    this.http.get<Payment[]>(this.apiUrl).subscribe({
      next: (res) => {
        // filter out deleted IDs
        this.payments = res.filter(p => !this.deletedIds.includes(p.paymentId));
        this.filteredPayments = this.payments;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load payments';
        this.loading = false;
      }
    });
  }

  filterPayments(): void {
    if (!this.day && !this.month && !this.year) {
      alert('Enter at least Day or Month or Year to filter');
      return;
    }

    this.loading = true;
    this.http.get<Payment[]>(`${this.apiUrl}/filter?Day=${this.day || 0}&Month=${this.month || 0}&Year=${this.year || 0}`)
      .subscribe({
        next: (res) => {
          // filter out deleted IDs
          this.filteredPayments = res.filter(p => !this.deletedIds.includes(p.paymentId));
          this.loading = false;
        },
        error: () => {
          this.error = 'No payments found for the selected filter';
          this.loading = false;
        }
      });
  }

  deletePayment(id: number): void {
    if (!confirm('Are you sure you want to delete this payment?')) return;

    // save to deleted list
    this.deletedIds.push(id);
    localStorage.setItem('deletedIds', JSON.stringify(this.deletedIds));

    // update UI
    this.filteredPayments = this.filteredPayments.filter(p => p.paymentId !== id);
    this.payments = this.payments.filter(p => p.paymentId !== id);
  }
}
