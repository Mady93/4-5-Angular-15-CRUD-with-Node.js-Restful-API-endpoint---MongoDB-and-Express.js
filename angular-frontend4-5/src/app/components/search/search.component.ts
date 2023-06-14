import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from 'src/app/models/product';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent implements OnInit {
  path = '../../../assets/img/logo.png';
  error:any;
  allProducts: Product[] = [];
  filteredProducts: Product[] = [];
  searchValue: string;

  constructor(private route: ActivatedRoute, private service:ProductService) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.searchValue = params['str'];

      this.service.getProducts().subscribe({
        next:( products)=>{
          this.allProducts = products;
          this.filterProducts();
        },
        error:(error:HttpErrorResponse)=>{
          console.error(error.message);
        }
      })

    /*   this.service.getProducts().subscribe(
        products => {
          this.allProducts = products;
          this.filterProducts();
        },
        error => {
          console.error(error);
        }
      ); */
    });
  }


  filterProducts(): void {
    if (this.searchValue) {
      this.filteredProducts = this.allProducts.filter(product =>
        this.matchSearchValue(product, this.searchValue)
      );
    } else {
      this.filteredProducts = [];
    }
  }
  
  matchSearchValue(product: Product, searchValue: string): boolean {
    const titleMatch = product.title.includes(searchValue);
    const descriptionMatch = product.description.includes(searchValue);
    const priceMatch = product.price.toString().includes(searchValue);
    const companyMatch = product.company.toString().includes(searchValue);
  
    return titleMatch || descriptionMatch || priceMatch || companyMatch;
  }


  deleteById(_id: number) {
    this.service.deleteProductById(_id).subscribe({
      next: () => {
      },
      error: (err: HttpErrorResponse) => {
        console.error(err);
        this.error = err.message;
      },
      complete: () => {
        console.log('complete');
      }
    });
  } 

}

  