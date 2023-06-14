import { HttpErrorResponse } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from 'src/app/models/product';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-product-edit',
  templateUrl: './product-edit.component.html',
  styleUrls: ['./product-edit.component.css']
})
export class ProductEditComponent {

  productId: number;
  form: FormGroup;
  error: any;

  constructor(private router: Router, private service: ProductService, private route: ActivatedRoute, private formBuilder: FormBuilder) { }

  ngOnInit(): void {
    this.productId = this.route.snapshot.params['_id'];

    if (this.productId) {

      this.service.getProductById(this.productId).subscribe({
        next:(product: Product) =>{
          this.form.patchValue({
            title: product.title,
            description: product.description,
            price: product.price,
            company: product.company
          });
        },
        error:(error: HttpErrorResponse) =>{
          this.error = error.message;
        },
        complete:() =>{
          console.log('Get _id on product-edit-component competed!')
        }
      });
    }

    this.form = this.formBuilder.group({
      title: ['',
      [
        Validators.required,
        Validators.pattern(/* "[a-zA-Z\s]+$" */ "^[a-zA-Z\^\s o \s$]*$"),
        Validators.minLength(2)
      ]
    ],
    description: ['',
      [Validators.required,
      Validators.pattern(/* "[a-zA-Z\s]+$" */ "^[a-zA-Z\^\s o \s$]*$"),
      Validators.minLength(2)
      ]
    ],
    price: ['',
      [Validators.required,
      Validators.pattern(/* "^[0-9]*$" */ "^[0-9\^\0.0-9.9]*$"),
      Validators.minLength(1)
      ]
    ],
    company: ['',
      [Validators.required,
      Validators.pattern(/* "[a-zA-Z\s]+$" */ "^[a-zA-Z\^\s o \s$]*$"),
      Validators.minLength(2)
      ]
    ]
    });
  }

  getTitle() {
    return this.form.get("title");
  }

  getDescription() {
    return this.form.get("description");
  }

  getPrice() {
    return this.form.get("price");
  }

  getCompany() {
    return this.form.get("company");
  }



  
  submit(form: FormGroup) {
    if (form.invalid) {
      return;
    }

    const product: Product = {
      _id: this.productId,
      title: form.value.title,
      description: form.value.description,
      price: form.value.price,
      company: form.value.company
    };

    if (window.confirm('Are you sure you want to update this product?')) {

      this.service.putProductById(product).subscribe({
        next:() => {
          this.router.navigate(['/product-list']);
        },
        error:(error: HttpErrorResponse) => {
          this.error = error.message;
        }
      });
    }
  }






}
