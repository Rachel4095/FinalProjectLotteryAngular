import { Component } from '@angular/core';
import { RaffleService } from '../../services/raffle/raffle.service';
import { CommonModule } from '@angular/common';
import { RaffleResponse } from '../../models/raffle';

@Component({
  selector: 'app-winner-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './winner-list.component.html',
  styleUrl: './winner-list.component.css'
})
export class WinnerListComponent {
  winners: RaffleResponse[] = [];

  constructor(private raffleSrv: RaffleService) {}

  ngOnInit() {
    this.raffleSrv.GetRaffleResults().subscribe({
      next: (data) => this.winners = data,
      error: (err) => console.error('Error fetching winners:', err)
    });
  }
}
