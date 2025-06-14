import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ResetPasswordRequest } from '../models/ResetPasswordRequest';
import { AppConfigService } from './app/services/app-config.service';

@Injectable({
  providedIn: 'root'
})
export class ResetPasswordService {

  //private baseUrl = 'https://${server_hostname}/api/auth'; 
  const configService = new AppConfigService();


  constructor(private http: HttpClient) {}

  resetPassword(data: ResetPasswordRequest): Observable<any> {
    const token = localStorage.getItem('token'); // Récupération du JWT

    if (!token) {
      throw new Error('Aucun token trouvé dans le stockage local.');
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    return this.http.post(`${this.configService.apiBaseUrl}/reset-password`, data, { headers });
  }
}
