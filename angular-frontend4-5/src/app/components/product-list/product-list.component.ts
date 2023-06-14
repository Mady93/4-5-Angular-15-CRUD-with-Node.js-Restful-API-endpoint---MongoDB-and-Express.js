import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Product } from 'src/app/models/product';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit{

  products: Product[] = [];
  error: any;

  path= '../../../assets/img/logo.png';

  constructor(private service: ProductService) { }

  ngOnInit(): void {
    this.getProducts();
  }

  getProducts() {
    this.service.getProducts().subscribe({
      next: (res) => {
        this.products = res;
      },
      error: (err: HttpErrorResponse) => {
        this.error = err;
      },
      complete: () => {
        console.log('complete');
      }
    })
  }


  deleteById(_id: number) {
    this.service.deleteProductById(_id).subscribe({
      next: () => {
        this.getProducts();
      },
      error:(err:HttpErrorResponse)=>{
        this.error = err;
      },
      complete:()=>{
        console.log('complete');
      }
    })
  }

}
