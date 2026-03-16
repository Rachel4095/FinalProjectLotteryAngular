import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  private baseUrl = 'https://localhost:7230/api';
  constructor(private http: HttpClient) { }


  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}/Product/GetAllProducts`);
  }
  addProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(`${this.baseUrl}/Product/AddProduct`, product);
  }
  deleteProduct(productId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/Product/DeleteProduct/${productId}`);
  }
  updateProduct(id: number, product: Product): Observable<Product> {
    return this.http.put<Product>(`${this.baseUrl}/Product/UpdateProduct/${product.id}`, product);
  }
  getProductByCategory(categoryName: string): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}/Product/GetProductByCategory/${categoryName}`);
  }

  GetProductByName(productName: string): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}/Product/GetProductByName/${productName}`);
  }
  AddProductToOrder(productId: number, quantity: number) {
    const payload = {
      productId: productId,
      quantity: quantity
    };
    return this.http.post(`${this.baseUrl}/Order/addItem`, payload);
  }
  GetProductBySponsor(sponsorId: number): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}/Product/GetProductBySponsor/${sponsorId}`);
  }
  GetProductByNumberOfBuyers(numOfBuyers: number): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}/Product/GetProductByNumOfBuyers/${numOfBuyers}`);
  }
  GetProductStatus(productId: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/Product/GetProductStatus/${productId}`);
  }
  GetSortedProductsByPrice(): Observable<Product[]> { 
    return this.http.get<Product[]>(`${this.baseUrl}/Product/GetSortedProductByPrice`);
  }
  GetSortedProductsByNumberOfBuyers(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}/Product/GetSortedProductByNumOfBuyers`);
    
  }
  GetUsersByProduct(productId: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/User/GetUsersByProduct/${productId}`);
  }

}
