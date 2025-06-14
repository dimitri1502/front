import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AppConfigService {
  private config: any;

  loadConfig(): Promise<void> {
    return fetch('assets/config.json')
      .then(response => response.json())
      .then(data => {
        this.config = data;
      });
  }

  get apiBaseUrl(): string {
    return this.config?.apiBaseUrl || '';
  }
}
