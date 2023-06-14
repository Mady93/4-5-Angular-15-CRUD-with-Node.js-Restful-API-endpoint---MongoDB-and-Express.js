import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, map, of, throwError } from 'rxjs';
import { Product } from '../models/product';
import { GlobalErrorHandlerService } from './globalErrorHandler.service';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  ProductAPIBaseUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient , private errorHandler:GlobalErrorHandlerService) { }

 /*  handleError(err: HttpErrorResponse): Observable<never> {
    switch (err.status) {
      case 404:
        return throwError(() => new Error('User not found: ' + err.status));
      case 401:
        return throwError(() => new Error('Unauthorized: ' + err.status));
      case 403:
        return throwError(() => new Error('Forbidden: ' + err.status));
      case 500:
        return throwError(() => new Error('Internal Server Error: ' + err.status));
      default:
        return throwError(() => new Error('An error occurred: ' + err.status));
    }
  } */

  getProducts(): Observable<Product[]> {
    return this.http.get<any>(this.ProductAPIBaseUrl + '/products').pipe(
      catchError((err: HttpErrorResponse) => this.errorHandler.handleError(err)) 
  
  )}
  



 getProductById(_id: number): Observable<Product> {

  return this.http.get<any>(this.ProductAPIBaseUrl + '/products/id/'+_id).pipe(
    catchError((err: HttpErrorResponse) => this.errorHandler.handleError(err))
  );
}






  postProduct(product: Product): Observable<Product> {
    const headers = { 'Content-Type': 'application/json' };
    const body = JSON.stringify(product);
  
    if (
      !product.title ||
      !product.description||
      product.price === undefined ||
      product.price === null || !product.company
    ) {
      return throwError(() => new HttpErrorResponse({ status: 406, statusText: 'Not Acceptable' }));
    }
  
    return this.http.post<Product>(this.ProductAPIBaseUrl + '/products/create/', body, { headers: headers }).pipe(
      catchError((err: HttpErrorResponse) => this.errorHandler.handleError(err))
    );
  }



 
  putProductById(product: Product): Observable<Product> {
    const headers = { 'content-type': 'application/json' };
    const body = JSON.stringify(product);
    const addr = this.ProductAPIBaseUrl + '/products/put/'+product._id;
  
    return this.http.put<Product>(addr, body, { headers: headers }).pipe(
      catchError((err: HttpErrorResponse) => this.errorHandler.handleError(err))
    );
  }
  
  deleteProductById(_id: number): Observable<void> {
    return this.http.delete<void>(this.ProductAPIBaseUrl + '/products/delete/'+_id).pipe(
      catchError((err: HttpErrorResponse) => this.errorHandler.handleError(err))
    );
   }

}
