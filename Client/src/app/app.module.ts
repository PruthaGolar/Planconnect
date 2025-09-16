import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { CommonModule } from '@angular/common';

import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { AdmindashboardComponent } from './admindashboard/admindashboard.component';
import { UserDashboardComponent } from './userdashboard/userdashboard.component';
import { HomeComponent } from './home/home.component';
import { NavbarComponent } from './navbar/navbar.component';
import { VendorComponent } from './vendor/vendor.component';
import { AddToCartPageComponent } from './add-to-cart-page/add-to-cart-page.component';
import { PaymentsComponent } from './userdashboard/payments/payments.component';
import { CartComponent } from './userdashboard/cart/cart.component';
import { HeaderComponent } from './header/header.component';
import { PaymentSuccessComponent } from './payment-success/payment-success.component';
import { AdminPaymentComponent } from './adminpayment/adminpayment.component';

import { AuthInterceptor } from './auth.interceptor';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegisterComponent,
    AdmindashboardComponent,
    UserDashboardComponent,
    HomeComponent,
    NavbarComponent,
    VendorComponent,
    AddToCartPageComponent,
    PaymentsComponent,
    CartComponent,
    
    HeaderComponent,
    PaymentSuccessComponent,
    AdminPaymentComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    CommonModule
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
