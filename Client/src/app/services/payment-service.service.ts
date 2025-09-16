// src/app/services/payment.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PaymentDto {
  paymentId: number;
  amount: number;
  paymentMethod: string;
  transactionId?: string;
  isSuccessful: boolean;
  paidAt: Date;
  userId: number;
}

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private apiUrl = 'https://localhost:5329/api/payments'; // your backend API

  constructor(private http: HttpClient) {}

  createPayment(payment: PaymentDto): Observable<any> {
    return this.http.post(this.apiUrl, payment);
  }
}
