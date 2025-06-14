import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HelloWorldService {
  private baseUrl = 'https://${SERVER_HOSTNAME}/api';

  constructor(private http: HttpClient) {}

  getHelloWorld(): Observable<string> {
    return this.http.get(`${this.baseUrl}/user/hello`, { responseType: 'text' as 'text' });
  }
}
