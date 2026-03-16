
export interface UserResponse {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  }
  

  export interface tokenResponse {
    token: string;
    tokenType: string;
    expiresIn: number;
    user: UserResponse; 
  }