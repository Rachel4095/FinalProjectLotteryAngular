export interface RaffleResponse {
    raffleId: number;
    productId: number;
    userId: number;
    productName?: string; 
    userName?: string;
    isDrawn: boolean;
}