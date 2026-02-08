import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { TokenService } from './token.service';
import { AuthResponse, LoginRequest, RegisterRequest, User } from '../models/user.model';
import { Observable, tap, map, throwError } from 'rxjs';

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = `${environment.apiUrl}/auth`;

  constructor(
    private http: HttpClient,
    private tokenService: TokenService
  ) { }

  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<ApiResponse<AuthResponse>>(`${this.apiUrl}/login`, credentials).pipe(
      map(response => {
        if (!response.success) {
          throw new Error(response.message);
        }
        // Save tokens
        this.tokenService.setToken(response.data.token);
        this.tokenService.setRefreshToken(response.data.refreshToken);
        // Return data in expected format
        return response.data;
      })
    );
  }

  register(userData: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<ApiResponse<AuthResponse>>(`${this.apiUrl}/register`, userData).pipe(
      map(response => {
        if (!response.success) {
          throw new Error(response.message);
        }
        // Save tokens
        this.tokenService.setToken(response.data.token);
        this.tokenService.setRefreshToken(response.data.refreshToken);
        // Return data in expected format
        return response.data;
      })
    );
  }

  logout(): Observable<any> { 
    return this.http.post(`${this.apiUrl}/logout`, {}).pipe(
      tap(() => {
        this.tokenService.clearTokens();
      })
    );
  }

  refreshToken(): Observable<AuthResponse> { 
    const refreshToken = this.tokenService.getRefreshToken();
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }
    return this.http.post<ApiResponse<{ token: string; id: string; name: string; email: string; role: string }>>(`${this.apiUrl}/refresh-token`, { refreshToken }).pipe(
      map(response => {
        if (!response.success) {
          throw new Error(response.message);
        }
        // Save new token
        this.tokenService.setToken(response.data.token);
        // Return in AuthResponse format
        return {
          token: response.data.token,
          refreshToken: refreshToken, // Keep existing refresh token
          user: {
            id: response.data.id,
            name: response.data.name,
            email: response.data.email,
            role: response.data.role as 'user' | 'admin'
          }
        };
      })
    );
  }

  isAuthenticated(): boolean {
    return !!this.tokenService.getToken() && !this.tokenService.isTokenExpired();
  }

  getCurrentUser(): User | null {
    const token = this.tokenService.getToken();
    if (!token) return null;
    
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload;
    } catch {
      return null;
    }
  }
}