import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WinnerListComponent } from '../winner-list/winner-list.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [WinnerListComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
