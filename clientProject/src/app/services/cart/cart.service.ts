import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { OrderResponse } from '../../models/cart';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class CartService {
  private baseUrl = 'https://localhost:7230/api';
    constructor(private http: HttpClient) { }
  
  GetOrderByUser() : Observable<OrderResponse> {
    return this.http.get <OrderResponse> (`${this.baseUrl}/Order/GetOrder`);

  }

  AddProductToOrder(productId: number, quantity: number) {
    const payload = {
      productId: productId,
      quantity: quantity
    };
    return this.http.post(`${this.baseUrl}/Order/addItem`, payload);
  }
  RemoveItemFromOrder(itemId: number) {
    return this.http.delete(`${this.baseUrl}/Order/RemoveItem/${itemId}`);
  }
  IncreaseItemQuantity(itemId: number, newQuantity: number) {
    const payload = {
      quantity: newQuantity
    };
    return this.http.post(`${this.baseUrl}/Order/increaseItem/${itemId}`, payload);
  }
  DecreaseItemQuantity(itemId: number, newQuantity: number) {
    const payload = {
      quantity: newQuantity
    };
    return this.http.post(`${this.baseUrl}/Order/decreaseItem/${itemId}`, payload);
  }
  CompleteOrder() {
    return this.http.post(`${this.baseUrl}/Order/CompleteOrder`, {});
  }
}
