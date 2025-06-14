import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AppConfigService } from './app-config.service';
@Injectable({
  providedIn: 'root'
})
export class HelloWorldService {
  //private baseUrl = 'https://${Sserver_hostname}/api';


  constructor(private http: HttpClient, private configService: AppConfigService) {}

  getHelloWorld(): Observable<string> {
    return this.http.get(`${this.configService.apiBaseUrl}/user/hello`, { responseType: 'text' as 'text' });
  }
}
