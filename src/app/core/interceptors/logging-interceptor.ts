import { HttpInterceptorFn } from '@angular/common/http';

export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  console.log(`[Interceptor] Petición saliente a: ${req.url}`);
  return next(req);
};