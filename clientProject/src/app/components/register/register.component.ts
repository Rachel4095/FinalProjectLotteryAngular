import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { signal } from '@angular/core';
import { AuthorzationService } from '../../services/Authorization/authorzation.service';
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
constructor(private authSrv: AuthorzationService) {};
newUser = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  password: ''
}
errorMessage: string | null = null;
resetForm() {
  this.newUser = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: ''
  };
  this.errorMessage = null;

}

onRegister() {
  console.log('הכפתור נלחץ! הנתונים שנשלחים:', this.newUser);
  this.authSrv.register(this.newUser).subscribe({
    next: (response) => {
      console.log('המשתמש נרשם בהצלחה!', response);
      this.resetForm();
    },
    error: (err) => {

      if (err.status === 400 && err.error) {
        this.errorMessage = err.error;
      } else {    
        this.errorMessage = 'חלה שגיאה ברישום. נסה שוב מאוחר יותר.';
    }

  }  });
}
}
