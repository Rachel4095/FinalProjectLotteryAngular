import { Component } from '@angular/core';
import { RaffleService } from '../../services/raffle/raffle.service';
import { CommonModule } from '@angular/common';
import { RaffleResponse } from '../../models/raffle';

@Component({
  selector: 'app-raffle',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './raffle.component.html',
  styleUrl: './raffle.component.css'
})
export class RaffleComponent {
constructor(private raffleSrv:RaffleService) { }
raffleResults:RaffleResponse[] = [];


isLoading: boolean = false;

ngOnInit() {
  this.raffleSrv.GetRaffleResults().subscribe({
    next: (data) => {
      this.raffleResults = data;
      // אם data ריק, ה-HTML יציג אוטומטית את הכפתור (בגלל ה-ngIf)
      // אם data מלא, ה-HTML יציג את הטבלה
    },
    error: (err) => console.error(err)
  });
}

makeRaffle() {
  this.raffleSrv.MakeRaffle().subscribe({
    next: (data) => {
      this.raffleResults = data;
    },
    error: (err) => {
      console.error('Error making raffle:', err);
    }
  })
}
}