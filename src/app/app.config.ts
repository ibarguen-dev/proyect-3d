import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { refreshtokenInterceptor } from 'shared/interceptor/refreshtoken/refreshtoken-interceptor';
import { jwtInterceptor } from 'shared/interceptor/jwt/jwt-interceptor';
import { requestInterceptor } from 'shared/interceptor/request/request-interceptor';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { idInterceptor } from 'shared/interceptor/id/id-interceptor';
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([refreshtokenInterceptor, jwtInterceptor, requestInterceptor, idInterceptor]))
  ]
};

