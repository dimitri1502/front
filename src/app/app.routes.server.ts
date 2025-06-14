import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'details-user/:id',
    renderMode: RenderMode.Server 
  }, 
  {
    path: '**',
    renderMode: RenderMode.Prerender 
  }
];
