import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';

import { ENVIRONMENT } from '../config/environment.token';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const config = inject(ENVIRONMENT);

  return next(
    request.clone({
      setHeaders: {
        Authorization: `Bearer ${config.authToken}`
      }
    })
  );
};
