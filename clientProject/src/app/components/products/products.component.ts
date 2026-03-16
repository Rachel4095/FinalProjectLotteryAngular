import { Component } from '@angular/core';
import { ProductsService } from '../../services/product/ProductsService';
//import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product';
import { Sponsor } from '../../models/sponsor';
import { FormsModule } from '@angular/forms';
import { signal } from '@angular/core';
import { SponsorService } from '../../services/Sponsor/sponsor.service';
import { ProductStatus } from '../../models/productStatus';
import { UserResponseToProduct } from '../../models/user';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {
  constructor(private productSrv: ProductsService,private sponsorsrv:SponsorService) { }
  products: Product[] = [];
  isEditMode: boolean = false;
  showProductModal: boolean = false;
  isAdmin: boolean = localStorage.getItem('userRole') === 'Admin';
  isNotFound: boolean = false;
  sponsors:Sponsor[]=[];
  selectedSponsorId: number | null = null;
  numOfBuyers: number | null = null;
  showStatusModal: boolean = false;
  selectedProduct:ProductStatus | null= null;
  selectedProductWithBuyers:UserResponseToProduct [] | null = null;
  showBuyersModal: boolean = false;

  newProduct: Product = {
    id: 0,
    name: '',
    description: '',
    price: 0,
    imageUrl: '',
    numOfBuyers: 0,
    categoryId: 0,
    sponsorId: 0,
    isDrawn: false,
    winnerName: '',
    winnerEmail: ''

  };
  p_id: number = 0;

  categories = [
    'הנבחרת', 'לבית ולמשפחה', 'מתנות לאישה', 'מתנות לגבר',
    'תיירות ונופש', 'שופינג לילדים', 'יופי וטיפוח', 'מוצרי חשמל'
  ];

  ngOnInit() {
    this.getProducts();
    this.sponsorsrv.GetAllSponsors().subscribe({next:(data)=>this.sponsors=data,
    error:(err)=>console.error('שגיאה בטעינת הספונסרים:', err)});
  }

  getProducts() {
    this.productSrv.getProducts().subscribe(data =>{

     this.products = data
     console.table(data)
    });
   
    
  }
  resetForm() {
    this.newProduct = { id: 0, name: '', description: '', price: 0, imageUrl: '', numOfBuyers: 0, isDrawn: false, winnerName: '', winnerEmail: '', categoryId: 0, sponsorId: 0 };
  }
  onDeleteProduct(productId: number) {
    this.productSrv.deleteProduct(productId).subscribe({
      next: () => {
        console.log('המוצר נמחק בהצלחה!');
        this.getProducts();
      },
      error: (err) => console.error('שגיאה במחיקה:', err)

    });
  }
 

  editProduct(product: Product) {
    this.isEditMode = true;
    this.newProduct = { ...product };
    this.showProductModal = true;
  }
  newProductModal() {
    this.isEditMode = false;
    this.resetForm();
    this.showProductModal = true;
  }


  closeModal() {
    this.showProductModal = false;
    this.isEditMode = false;
    this.resetForm();
  }

  onSaveProduct() {
    if (this.isEditMode) {
      this.productSrv.updateProduct(this.newProduct.id, this.newProduct).subscribe({
        next: (updatedProduct) => {
          console.log('המוצר עודכן בהצלחה!', updatedProduct);
          this.getProducts();
          this.closeModal();
        },
        error: (err) => console.error('שגיאה בעדכון:', err)
      });
    } else {
      console.log('הכפתור נלחץ! הנתונים שנשלחים:', this.newProduct);
      this.productSrv.addProduct(this.newProduct).subscribe({
        next: (addedProduct) => {
          console.log('המוצר נוסף בהצלחה!', addedProduct);
          this.getProducts();
          this.closeModal();
        }
        ,
        error: (err) => console.error('שגיאה בהוספה:', err)
      });
    }
  }

  selectedCategoryName = signal<string | null>(null);
  selectCategory(categoryName: string | null) {
    this.isNotFound = false;
    this.selectedCategoryName.set(categoryName);
    if (categoryName === null) {
      this.getProducts();
      return;
    }
    else {
      this.productSrv.getProductByCategory(categoryName).subscribe(data => this.products = data);
    }

  }
  searchTerm: string = '';
  onSearch() {
    this.isNotFound = false; 
    if (this.searchTerm.trim() === '') {
      this.getProducts();
      return;
    }
    console.log('Searching for:', this.searchTerm)
    this.productSrv.GetProductByName(this.searchTerm).subscribe({
      next: (data) => {
        this.products = Array.isArray(data) ? data : [data];
        if (this.products.length === 0) {
          this.isNotFound = true;
        }
      },
      error: (err) =>{ console.error('Search error:', err)
        this.isNotFound = true;
      }
    });
  }

  addItemToBasket(productId: number) {
    console.log(this.p_id);
    const productid =productId
    const quantity = 1; 
    console.log(' ב!');
    this.productSrv.AddProductToOrder(productid, quantity).subscribe({
      next: () => {
        console.log('המוצר נוסף לסל בהצלחה!');
      },
      error: (err) => console.error('שגיאה בהוספה לסל:', err)
    });
}

onSearchBySponsor() {
  this.isNotFound = false;
  if (this.selectedSponsorId === null) {
    this.getProducts();
    return;
  } else { 
    this.productSrv.GetProductBySponsor(this.selectedSponsorId).subscribe({
      next: (data) => {
        this.products = data;
      },
      error: (err) => console.error('שגיאה בחיפוש לפי תורם:', err)
    });
  }
}
onSearchByNumOfBuyers() {
  this.isNotFound = false;
  if (this.numOfBuyers === null || this.numOfBuyers < 0) {
    this.getProducts();
    return;
  } else {
    this.productSrv.GetProductByNumberOfBuyers(this.numOfBuyers).subscribe({
      next: (data) => {
        this.products = data;
      }
      ,
      error: (err) => console.error('שגיאה בחיפוש לפי מספר קונים:', err)
    });
  }

}
closeStatusModal() {
  this.showStatusModal = false;

}
openStatusModal(productId: number) {
  this.selectedProduct = null;
  this.showStatusModal = true;
  this.productSrv.GetProductStatus(productId).subscribe({
    next: (data) => {
      this.selectedProduct = data;
    },
    error: (err) => console.error('שגיאה בטעינת סטטוס המוצר:', err)
  });
}
onSortChange(event: any) {
  const value = event.target.value;
  this.isNotFound = false; // איפוס סטטוס שגיאה

  if (value === 'priceAsc') {
    this.productSrv.GetSortedProductsByPrice().subscribe({
      next: (data) => this.products = data,
      error: (err) => console.error('שגיאה במיון לפי מחיר:', err)
    });
  } 
  else if (value === 'buyersAsc') {
    this.productSrv.GetSortedProductsByNumberOfBuyers().subscribe({
      next: (data) => this.products = data,
      error: (err) => console.error('שגיאה במיון לפי רכישות:', err)
    });
  } 
  else {
    this.getProducts(); // חזרה לסדר רגיל
  }
}
openBuyersModal(productId: number) {
  this.selectedProductWithBuyers = null;
  this.showBuyersModal = true;
  this.productSrv.GetUsersByProduct(productId).subscribe({
    next: (data) => {
      this.selectedProductWithBuyers = data;
    },
    error: (err) => console.error('שגיאה בטעינת רשימת הרוכשים:', err)
  });
}

closeBuyersModal() {
  this.showBuyersModal = false;
  this.selectedProductWithBuyers = null;
}
get hasActiveDraws(): boolean {
  return this.products.some(p => p.isDrawn);
}
}