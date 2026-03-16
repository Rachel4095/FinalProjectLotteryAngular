import { Component } from '@angular/core';

import { Router } from '@angular/router';
import { inject } from '@angular/core';


@Component({
  selector: 'app-order-success',
  standalone: true,
  imports: [],
  templateUrl: './order-success.component.html',
  styleUrl: './order-success.component.css'
})
export class OrderSuccessComponent {
  orderNumber: string = Math.random().toString(36).substr(2, 9).toUpperCase();
  private router = inject(Router);
  goToCatalog() {
    this.router.navigate(['/products']);
  }

  // goToMyOrders() {
  //   this.router.navigate(['/orders']); // או כל נתיב אחר שיש לך
  // }
}
