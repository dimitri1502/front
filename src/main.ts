import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';
import { AppConfigService } from './app/services/app-config.service';

if (process.env['NODE_ENV'] === 'production') {
  enableProdMode();
}

const configService = new AppConfigService();

configService.loadConfig().then(() => {
  platformBrowserDynamic([
    { provide: AppConfigService, useValue: configService }
  ])
    .bootstrapModule(AppModule)
    .catch(err => console.error(err));
});
