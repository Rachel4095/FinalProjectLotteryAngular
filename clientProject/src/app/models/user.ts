export interface User { 
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    password: string;
  }
  export interface UserResponseToProduct {
    id?: number;            
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    quantity?: number;     
}