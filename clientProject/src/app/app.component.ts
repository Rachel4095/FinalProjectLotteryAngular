
import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router'; 
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterModule], 
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'המכירה הסינית';
 
  get isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }
  get isAdmin(): boolean {
    return localStorage.getItem('userRole') === 'Admin';
  }
}