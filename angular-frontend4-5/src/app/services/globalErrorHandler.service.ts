import { ErrorHandler, Injectable } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { throwError } from 'rxjs';

@Injectable()
export class GlobalErrorHandlerService implements ErrorHandler {
  constructor() { }

  handleError(error: Error | HttpErrorResponse) {
    console.log('GlobalErrorHandlerService');
    console.error('An error occurred:', error);

    if (error instanceof HttpErrorResponse) {
      switch (error.status) {
        case 0:
          return throwError(() => new HttpErrorResponse({ status: 0, error: 'Server down' }));
        case 404:
          return throwError(() => new HttpErrorResponse({ status: 404, error: 'User not found' }));
        case 401:
          return throwError(() => new HttpErrorResponse({ status: 401, error: 'Unauthorized' }));
        case 403:
          return throwError(() => new HttpErrorResponse({ status: 403, error: 'Forbidden' }));
        case 500:
          return throwError(() => new HttpErrorResponse({ status: 500, error: 'Internal Server Error' }));
        default:
          return throwError(() => new HttpErrorResponse({ status: error.status, error: 'An error occurred' }));
      }
    } else {
      throw error;
    }
  }

} 