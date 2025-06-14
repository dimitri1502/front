import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginResponse } from '../models/loginResponse'; 
import { loginRequest } from '../models/loginRequest';
import { registerRequest } from '../models/registerRequest';
import { AppConfigService } from './app/services/app-config.service';
import {jwtDecode} from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  //private baseUrl = 'https://${server_hostname}/api/auth';
  const configService = new AppConfigService();

  private tokenKey = 'token';
  constructor(private http: HttpClient) {}

  login(request: loginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.configService.apiBaseUrl}/login`, request);
  }

  // Sauvegarder le token dans le stockage local
  saveToken(token: string): void {
    localStorage.setItem('token', token);
  }

  // Récupérer le token depuis le stockage local
  getToken(): string | null {
  if (typeof window !== 'undefined' && window.localStorage) {
    return localStorage.getItem('token');
  }
    return null;
  }

  // Supprimer le token
  logout(): void {
    localStorage.removeItem(this.tokenKey);
  }

  // Vérifie si le token est expiré
  isTokenExpired(token: string): boolean {
    try {
      const decoded: any = jwtDecode(token);
      const exp = decoded.exp;
      if (!exp) return true;

      const now = Math.floor(Date.now() / 1000);
      return exp < now;
    } catch (error) {
      return true;
    }
  }

  register(request: registerRequest): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
    return this.http.post(`${this.configService.apiBaseUrl}/register`, request, { headers });
  }

}
