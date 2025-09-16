import { NgModule } from '@angular/core';
import { RouterModule, RouterOutlet, Routes } from '@angular/router';

import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { HomeComponent } from './home/home.component';
import { AdmindashboardComponent } from './admindashboard/admindashboard.component';
import { UserDashboardComponent } from './userdashboard/userdashboard.component';
import { PaymentsComponent } from './userdashboard/payments/payments.component';
import { CartComponent } from './userdashboard/cart/cart.component';
import { PaymentSuccessComponent } from './payment-success/payment-success.component';
import { VendorComponent } from './vendor/vendor.component';
import { AdminPaymentComponent } from './adminpayment/adminpayment.component';

const routes: Routes = [
  { path: '', component: HomeComponent }, // Default homepage
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'admin-dashboard', component: AdmindashboardComponent },
  { path: 'admin/payments', component: AdminPaymentComponent },
  { path: 'user-dashboard', component: UserDashboardComponent },
  { path: 'payments', component: PaymentsComponent },
  { path: 'cart', component: CartComponent },
  { path: 'payment-success', component: PaymentSuccessComponent },
  { path: 'vendors', component : VendorComponent },
  { path: 'vendors/:id', component: VendorComponent },
  // Redirects
  { path: '', redirectTo: '/login', pathMatch: 'full' }, // Optional: overrides homepage
  { path: '**', redirectTo: '' }, // Catch-all
  { path: 'admin/payments', component: AdminPaymentComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes),RouterOutlet],
  exports: [RouterModule]
})
export class AppRoutingModule {}
