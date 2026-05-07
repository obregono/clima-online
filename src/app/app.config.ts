import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

// Importaciones cruciales para HTTP y el Interceptor
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { loggingInterceptor } from './core/interceptors/logging-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    // Habilitamos HTTP y le pasamos nuestro interceptor
    provideHttpClient(withInterceptors([loggingInterceptor]))
  ]
};