import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthorzationService } from '../../services/Authorization/authorzation.service';
import { Router } from '@angular/router';
import { inject } from '@angular/core';
import { RouterLink } from '@angular/router'; 

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink], 
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})


export class LoginComponent {
  constructor(private authSrv: AuthorzationService) {};
  private route = inject(Router);
  loginData = {
    email: '',
    password: ''
  }
  errorMessage: string | null = null;
  onLogin() {
    console.log('הכפתור נלחץ! הנתונים שנשלחים:', this.loginData); 
    this.authSrv.login(this.loginData).subscribe({
      next: (response) => { 
        console.log('המשתמש התחבר בהצלחה!', response);
        this.route.navigate(['/home']); // ניתוב לדף המוצרים לאחר התחברות מוצלחת
        this.errorMessage = null; // איפוס הודעת השגיאה במקרה של הצלחה
      },
      error: (err) => {
        if (err.error && err.error.detail) {
          this.errorMessage = err.error.detail; 
       } 
       else if (typeof err.error === 'string') {
          this.errorMessage = err.error;
       }
       else {
          this.errorMessage = "אימייל או סיסמה אינם נכונים";
       }
      }
    });
    }

}
