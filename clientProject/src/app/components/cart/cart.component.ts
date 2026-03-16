import { Component } from '@angular/core';
import { CartService } from '../../services/cart/cart.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {Router} from '@angular/router';
import { inject } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
  constructor(private cartsrv:CartService) { }
  private route = inject(Router);

    cartItems: any[] = [];
    cart: any;

  ngOnInit() {
    this.loadCart();
  }
  loadCart() {
    this.cartsrv.GetOrderByUser().subscribe({
      next: (response) => {
        console.log('פרטי ההזמנה:', response);
        this.cartItems = response.items;
        this.cart = response;
         // הנחה שהתגובה מכילה מערך של פריטים תחת המפתח 'items'
      },
      error: (err) => console.error('שגיאה בטעינת פרטי ההזמנה:', err)
    });

}
removeItem(itemId: number) {
this.cartsrv.RemoveItemFromOrder(itemId).subscribe({
  next: () => {
    console.log('פריט הוסר מהעגלה בהצלחה!');  
    this.loadCart(); // טען מחדש את פרטי ההזמנה כדי לעדכן את התצוגה
  },
  error: (err) => console.error('שגיאה בהסרת הפריט מהעגלה:', err)
});


  
}
decreaseItem(item: number, quantity: number) {
  console.log( item);
    this.cartsrv.DecreaseItemQuantity(item, quantity).subscribe({
      next: () => {
        console.log('כמות הפריט עודכנה בהצלחה!');  
        this.loadCart(); // טען מחדש את פרטי ההזמנה כדי לעדכן את התצוגה
      },
      error: (err) => console.error('שגיאה בעדכון כמות הפריט:', err)
    });

}

increaseItem(item: number, quantity: number) {
  console.log( item);
  this.cartsrv.IncreaseItemQuantity(item,quantity).subscribe({
    next: () => {
      console.log('כמות הפריט עודכנה בהצלחה!');  
      this.loadCart(); // טען מחדש את פרטי ההזמנה כדי לעדכן את התצוגה
    },
    error: (err) => console.error('שגיאה בעדכון כמות הפריט:', err)
  });
}
completeOrder() {
  this.cartsrv.CompleteOrder().subscribe({
    next: () => {
      console.log('ההזמנה הושלמה בהצלחה!');
      this.route.navigate(['/order-success']); 
    },
    error: (err) => console.error('שגיאה בהשלמת ההזמנה:', err)
  });
}
hasDrawnItems(): boolean {
  // בודק אם לפחות פריט אחד בסל מסומן ככזה שכבר הוגרל
  return this.cartItems?.some(item => item.isDrawn) ?? false;
}
}
