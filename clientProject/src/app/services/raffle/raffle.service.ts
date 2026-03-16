import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RaffleResponse } from '../../models/raffle';

@Injectable({
  providedIn: 'root'
})
export class RaffleService {

    private baseUrl = 'https://localhost:7230/api';
    constructor(private http: HttpClient) { }

    MakeRaffle(): Observable<RaffleResponse[]>  {
        return this.http.get<RaffleResponse[]>(`${this.baseUrl}/Raffle/MakeRaffle`, {});
    }
    GetRaffleResults(): Observable<RaffleResponse[]> {
        return this.http.get<RaffleResponse[]>(`${this.baseUrl}/Raffle/GetRaffle`, {});
    }

}
