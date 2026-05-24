import { bootstrapApplication } from '@angular/platform-browser';
import { ErrorHandler, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { AppComponent } from './app/app.component';
import { appRoutes } from './app/app.routes';
import { authInterceptor } from './app/core/http/auth.interceptor';
import { httpErrorInterceptor } from './app/core/http/http-error.interceptor';
import { APP_CONFIG } from './app/core/config/app-config';
import { ENVIRONMENT } from './app/core/config/environment.token';
import { GlobalErrorHandlerService } from './app/core/errors/error-handler.service';

bootstrapApplication(AppComponent, {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(appRoutes),
    provideHttpClient(withInterceptors([authInterceptor, httpErrorInterceptor])),
    { provide: ENVIRONMENT, useValue: APP_CONFIG },
    { provide: ErrorHandler, useClass: GlobalErrorHandlerService }
  ]
}).catch((error) => console.error(error));
