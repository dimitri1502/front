import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserInfo } from '../models/userInfo'; 
import { UserWithRoles } from '../models/userWithRoles';
import { Roles } from '../models/roles';
import { UserUpdateRequest } from '../models/UserUpdateRequest';
import { AppConfigService } from './app-config.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  //private baseUrl = 'https://${server_hostname}/api/user'; 


  constructor(private http: HttpClient, private configService: AppConfigService) {}

  getUserInfo(): Observable<UserInfo> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
    return this.http.get<UserInfo>(`${this.configService.apiBaseUrl}/user/infos`, { headers });
  }

  getUserRoles(): Observable<Roles[]> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
    return this.http.get<Roles[]>(`${this.configService.apiBaseUrl}/user/roles`, { headers });
  }

  getAllUsersWithRoles(): Observable<UserWithRoles[]> {
  const token = localStorage.getItem('token');
  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });
    return this.http.get<UserWithRoles[]>(`${this.configService.apiBaseUrl}/user/all`, { headers });
  }

  getUserDetails(id: number): Observable<UserWithRoles> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
    return this.http.get<UserWithRoles>(`${this.configService.apiBaseUrl}/user/${id}`, { headers });
  }


  updateUser(id: number, request: UserUpdateRequest): Observable<UserWithRoles> {
  const token = localStorage.getItem('token');
  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });
    return this.http.put<UserWithRoles>(`${this.configService.apiBaseUrl}/user/${id}`, request, { headers });
  }

  deleteUser(id: number): Observable<any> {
  const token = localStorage.getItem('token');
  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });
    return this.http.delete<any>(`${this.configService.apiBaseUrl}/user/${id}`, { headers });
  }
  
  changeUserPassword(id: number, newPassword: string): Observable<any> {
  const token = localStorage.getItem('token');
  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json'
  });
  const body = { newPassword };
      return this.http.put<any>(`${this.configService.apiBaseUrl}/user/${id}/change-password`, body, { headers });
    }

}
