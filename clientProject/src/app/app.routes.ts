import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { ProductsComponent } from './components/products/products.component';
import { CartComponent } from './components/cart/cart.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { OrderSuccessComponent } from './components/order-success/order-success.component';
import { SponsorComponent } from './components/sponsor/sponsor.component';
import { LogoutComponent } from './components/logout/logout.component';
import { RaffleComponent } from './components/raffle/raffle.component';


export const routes: Routes = [
  { path: '', component: HomeComponent },             // דף הבית
  { path: 'products', component: ProductsComponent }, // קטלוג הפרסים
  { path: 'cart', component: CartComponent },         // סל הקניות
  { path: 'login', component: LoginComponent },       // התחברות
  {path: 'register',component:RegisterComponent},
  {path:'order-success',component:OrderSuccessComponent},
  {path:'sponsors',component:SponsorComponent}, // עמוד ספונסרים
  {path:'logout',component:LogoutComponent},
  {path:'raffle',component:RaffleComponent},
  { path: '**', redirectTo: '' }                      // ניתוב לכל כתובת לא מוכרת
];
