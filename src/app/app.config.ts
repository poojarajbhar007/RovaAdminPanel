import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import {  provideToastr } from 'ngx-toastr';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { interceptorServiceInterceptor } from './services/interceptors/interceptor-service.interceptor';
import { errorInterceptor } from './services/interceptors/error.interceptor';
import {provideAnimationsAsync} from "@angular/platform-browser/animations/async";

export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), 
    provideRouter(routes),
    provideHttpClient(withInterceptors([interceptorServiceInterceptor,errorInterceptor])),
    provideToastr(),
    provideAnimationsAsync(), provideAnimationsAsync(),
    
  ]
};
