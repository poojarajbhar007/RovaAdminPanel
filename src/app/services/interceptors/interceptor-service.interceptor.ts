import { HttpInterceptorFn } from '@angular/common/http';
import { AdminServiceService } from '../admin-service.service';
import { inject } from '@angular/core';

export const interceptorServiceInterceptor: HttpInterceptorFn = (req, next) => {
  const adminService = inject(AdminServiceService);

  const token = adminService.getToken();
  const authReq = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });
  
  return next(authReq);
};
