import { enableProdMode } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';
import { AppConfigService } from './app/services/app-config.service';

if (import.meta.env.MODE === 'production') {
  enableProdMode();
}

// Charger le fichier config.json AVANT de démarrer l'app
const configService = new AppConfigService();

configService.loadConfig().then(() => {
  bootstrapApplication(AppComponent, {
    ...appConfig,
    providers: [
      ...appConfig.providers,
      { provide: AppConfigService, useValue: configService }
    ]
  }).catch(err => console.error('Erreur de démarrage:', err));
});
