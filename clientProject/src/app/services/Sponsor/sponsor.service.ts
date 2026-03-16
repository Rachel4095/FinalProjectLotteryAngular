import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Sponsor } from '../../models/sponsor';

@Injectable({
  providedIn: 'root'
})
export class SponsorService {

    private baseUrl = 'https://localhost:7230/api';
    constructor(private http: HttpClient) { }
    GetAllSponsors():Observable<Sponsor[]>{
      return this.http.get<Sponsor[]>(`${this.baseUrl}/Sponsor/GetAllSponsors`);
    }
    AddSponsor(sponsor: Sponsor): Observable<Sponsor> {
      return this.http.post<Sponsor>(`${this.baseUrl}/Sponsor/AddSponsor`, sponsor);
    }
    DeleteSponsor(sponsorId: number): Observable<void> {
      return this.http.delete<void>(`${this.baseUrl}/Sponsor/DeleteSponsor/${sponsorId}`);
    }
    UpdateSponsor(sponsor: Sponsor): Observable<Sponsor> {
      return this.http.put<Sponsor>(`${this.baseUrl}/Sponsor/UpdateSponsor/${sponsor.id}`, sponsor);
    }
    GetSponsorByName(name: string): Observable<Sponsor[]> {
      return this.http.get<Sponsor[]>(`${this.baseUrl}/Sponsor/GetSponsorByName/${name}`);
    }
    GetSponsorByEmail(email: string): Observable<Sponsor[]> {
      return this.http.get<Sponsor[]>(`${this.baseUrl}/Sponsor/GetSponsorByEmail/${email}`);
    }
    GetSponsorByGift(gift: number): Observable<Sponsor[]> {
      return this.http.get<Sponsor[]>(`${this.baseUrl}/Sponsor/GetSponsorByProduct/${gift}`);
    }
}
