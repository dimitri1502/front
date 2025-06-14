import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppConfigService } from './app/services/app-config.service';


const configService = new AppConfigService();

configService.loadConfig().then(() => {
  platformBrowserDynamic([
    { provide: AppConfigService, useValue: configService }
  ])
    .bootstrapModule(AppModule)
    .catch(err => console.error(err));
});

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
