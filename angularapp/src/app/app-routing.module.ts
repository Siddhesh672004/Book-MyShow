import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './components/authguard/auth.guard';
import { HomeComponent } from './components/home/home.component';
import { ErrorComponent } from './components/error/error.component';
import { RegistrationComponent } from './components/registration/registration.component';
import { LoginComponent } from './components/login/login.component';
import { AdminaddmovieComponent } from './components/adminaddmovie/adminaddmovie.component';
import { AdminviewmovieComponent } from './components/adminviewmovie/adminviewmovie.component';
import { AdminviewbookingComponent } from './components/adminviewbooking/adminviewbooking.component';
import { UserviewmovieComponent } from './components/userviewmovie/userviewmovie.component';
import { UserbookingmovieComponent } from './components/userbookingmovie/userbookingmovie.component';
import { UserviewbookingComponent } from './components/userviewbooking/userviewbooking.component';

// url -> which component to show (day 34)
// canActivate: [AuthGuard] -> the guard runs first and decides if you're allowed in
const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'signup', component: RegistrationComponent },
  { path: 'login', component: LoginComponent },
  { path: 'error', component: ErrorComponent },

  // admin pages (guard checks the url starts with "admin" -> needs ADMIN role)
  { path: 'admin/add/newMovies', component: AdminaddmovieComponent, canActivate: [AuthGuard] },
  // same add component, but with an id in the url it opens in edit mode
  { path: 'admin/edit/Movie/:movieId', component: AdminaddmovieComponent, canActivate: [AuthGuard] },
  { path: 'admin/view/Movies', component: AdminviewmovieComponent, canActivate: [AuthGuard] },
  { path: 'admin/view/AllBookings', component: AdminviewbookingComponent, canActivate: [AuthGuard] },

  // user pages (url starts with "user" -> needs USER role)
  { path: 'user/view/Movies', component: UserviewmovieComponent, canActivate: [AuthGuard] },
  { path: 'user/bookMovie/:movieId', component: UserbookingmovieComponent, canActivate: [AuthGuard] },
  { path: 'user/view/Mybookings', component: UserviewbookingComponent, canActivate: [AuthGuard] },

  // any other url -> error page
  { path: '**', redirectTo: 'error' }
];

@NgModule({
  // 'enabled' -> a new page always opens at the top, the Back button goes back to where you were
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
