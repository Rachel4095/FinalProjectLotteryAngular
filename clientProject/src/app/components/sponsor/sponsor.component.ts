import { Component } from '@angular/core';
import { SponsorService } from '../../services/Sponsor/sponsor.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-sponsor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sponsor.component.html',
  styleUrl: './sponsor.component.css'
})
export class SponsorComponent {
  constructor(private srvSpons:SponsorService) { }
  sponsors:any[] = [];
  newSponsor = {
    id:0,
    fullName: '',
    email: '',
    products: [] 
  };
  showModal: boolean = false;
  isEditMode = false;
  searchNotFound: boolean = false;
  openModal() {
    this.isEditMode = false; 
    this.newSponsor = { id: 0, fullName: '', email: '', products: [] };
    this.showModal = true;
  }
  openEditModal(sponsor: any) {
    this.isEditMode = true;
    this.newSponsor = { ...sponsor }; 
    this.showModal = true;
}
  closeModal() {
    this.showModal = false;
  }
  ngOnInit() {
    this.getSponsors();
  }   
  getSponsors() {
    this.srvSpons.GetAllSponsors().subscribe(data => this.sponsors = data);
  }
  saveSponsor() {
    if (this.isEditMode) {
      this.srvSpons.UpdateSponsor( this.newSponsor).subscribe(() => {
          this.getSponsors(); 
          this.closeModal();
      });
  }
  else {
    this.srvSpons.AddSponsor(this.newSponsor).subscribe(() => {
        this.getSponsors();
        this.closeModal();
    });
}
}
  deleteSponsor(sponsorId: number) {
    if (confirm('האם אתה בטוח שברצונך למחוק את התורם הזה?')) {
      this.srvSpons.DeleteSponsor(sponsorId).subscribe({
        next: () => {
          this.getSponsors();
        },
        error: (err) => {
          if (err.status === 400 && err.error.message) {
            alert(err.error.message); // יציג: "לא ניתן למחוק תורם שיש לו מוצרים..."
          } else {
            alert('אירעה שגיאה בלתי צפויה במחיקה');
          }
          console.error('שגיאה במחיקה:', err);
        }
      });
    }
}
searchByName(event: any) {
  const name = event.target.value;
  this.searchNotFound = false; // איפוס בכל חיפוש חדש
  if (!name || name.trim() === '') {
    this.searchNotFound = false;
    this.getSponsors();
    return;
  }
  if ( name.trim()) {
    this.srvSpons.GetSponsorByName(name).subscribe({
      next: (data) => {
        this.sponsors = data ? [data] : [];
        this.searchNotFound = this.sponsors.length === 0;
      },
      error: (err) => {
        this.sponsors = [];
        this.searchNotFound = true;
      }
    });
  } else {
    this.getSponsors();
  }
}
searchByEmail(event: any) {
  const email = event.target.value;
  this.searchNotFound = false; 
  if (!email || email === '') {
    this.searchNotFound = false;
    this.getSponsors();
    return;
  }
  if (email) {
    this.srvSpons.GetSponsorByEmail(email).subscribe({
      next: (data) => {
        this.sponsors = data ? [data] : [];
        this.searchNotFound = this.sponsors.length === 0;
      },
      error: (err) => {
        this.sponsors = [];
        this.searchNotFound = true;
      }
    })
  }
    else {
      this.getSponsors();
    }
}
searchByGift(event: any) {
  const gift = event.target.value;
  if (!gift || gift === '') {
    this.searchNotFound = false;
    this.getSponsors();
    return;
  }
  if (gift) {
    this.srvSpons.GetSponsorByGift(gift).subscribe({
      next: (data) => {
        this.sponsors = data ? [data] : []; 
        this.searchNotFound = this.sponsors.length === 0;
      },
      error: (err) => {
        this.sponsors = [];
        this.searchNotFound = true;
      }
    });  
  }
    else {
      this.getSponsors();
    }
}
}