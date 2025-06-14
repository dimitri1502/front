import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root'
})

export class AppConfigService {
  private config: any;

  get apiBaseUrl(): string {
    return this.config?.apiBaseUrl || '';
  }

  loadConfig(): Promise<void> {
    return fetch('../../assets/config.json')
      .then(response => response.json())
      .then(data => {
        this.config = data;
      })
      .catch((error) => {
        console.error('Erreur de chargement du fichier config.json', error);
        return Promise.reject(error);
      });
  }
}
