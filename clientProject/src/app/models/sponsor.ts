import { Product } from './product';
export interface Sponsor {
    id?: number;         
    fullName?: string;
    email?: string;
    products: Product[]; 
}
