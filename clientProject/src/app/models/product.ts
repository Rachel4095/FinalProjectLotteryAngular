export interface Product {
    id: number;
    name?: string;
    description?: string;
    price?: number;
    categoryId?: number;
    categoryName?: string;
    sponsorId?: number;
    sponsorName?: string;
    numOfBuyers: number;
    imageUrl?: string;
    isDrawn: boolean; 
    winnerName?: string;
    winnerEmail?: string;

  }
