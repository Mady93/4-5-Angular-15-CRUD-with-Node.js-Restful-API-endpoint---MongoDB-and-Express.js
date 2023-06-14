import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Product } from 'src/app/models/product';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-product-create',
  templateUrl: './product-create.component.html',
  styleUrls: ['./product-create.component.css']
})
export class ProductCreateComponent implements OnInit{

  form: FormGroup;
  product: Product;
  error: any;

  constructor(private router: Router, private service: ProductService,private formBuilder: FormBuilder) { }

  ngOnInit(): void {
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

  

  addProduct(form: FormGroup) {
    
    if (form.invalid)
      return;
    
    this.service.postProduct(form.value)
      .subscribe({
        next: () => {
          form.reset();
          this.router.navigate(["/product-list"]);
        },
        error: (err: HttpErrorResponse) => {
          this.error = err.message;
        },
        complete: () => {
          console.log('complete');
        }
      });
  }
}
