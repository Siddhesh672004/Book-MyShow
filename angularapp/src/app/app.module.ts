import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { AuthInterceptor } from './services/auth.interceptor';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AdminaddmovieComponent } from './components/adminaddmovie/adminaddmovie.component';
import { AdminnavComponent } from './components/adminnav/adminnav.component';
import { AdminviewbookingComponent } from './components/adminviewbooking/adminviewbooking.component';
import { AdminviewmovieComponent } from './components/adminviewmovie/adminviewmovie.component';
import { ErrorComponent } from './components/error/error.component';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/login/login.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { RegistrationComponent } from './components/registration/registration.component';
import { UserbookingmovieComponent } from './components/userbookingmovie/userbookingmovie.component';
import { UsernavComponent } from './components/usernav/usernav.component';
import { UserviewbookingComponent } from './components/userviewbooking/userviewbooking.component';
import { UserviewmovieComponent } from './components/userviewmovie/userviewmovie.component';

@NgModule({
  // every component has to be listed here or angular won't know it
  declarations: [
    AppComponent,
    AdminaddmovieComponent,
    AdminnavComponent,
    AdminviewbookingComponent,
    AdminviewmovieComponent,
    ErrorComponent,
    HomeComponent,
    LoginComponent,
    NavbarComponent,
    RegistrationComponent,
    UserbookingmovieComponent,
    UsernavComponent,
    UserviewbookingComponent,
    UserviewmovieComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,       // for [(ngModel)] and template driven forms
    HttpClientModule   // for calling the backend
  ],
  // our interceptor puts the jwt token on every request
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
