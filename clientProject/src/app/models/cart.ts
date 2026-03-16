
export interface OrderItemResponse {
    id: number;
    quantity?: number;
    price?: number;
    subtotal?: number;
    productId?: number;
    productName?: string;
  }
  
  export interface OrderResponse {
    id: number;
    totalAmount?: number;
    isComplete: boolean;
    items: OrderItemResponse[]; 
  }