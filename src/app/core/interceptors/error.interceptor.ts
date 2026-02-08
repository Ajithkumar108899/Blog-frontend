import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { TokenService } from '../services/token.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const tokenService = inject(TokenService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        // Unauthorized - clear tokens and redirect to login
        // Skip clearing if this is already a login/register request to avoid infinite loop
        if (!req.url.includes('/auth/login') && !req.url.includes('/auth/register')) {
          tokenService.clearTokens();
        }
        router.navigate(['/auth/login']);
      }
      
      // Extract error message from backend response
      const errorMessage = error.error?.message || error.message || 'An error occurred';
      
      // Create a new error with the message
      const customError = {
        ...error,
        error: {
          ...error.error,
          message: errorMessage
        }
      };
      
      return throwError(() => customError);
    })
  );
};
