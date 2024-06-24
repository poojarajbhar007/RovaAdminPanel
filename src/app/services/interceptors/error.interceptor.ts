import { HttpInterceptorFn } from '@angular/common/http';
import { throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AdminServiceService } from '../admin-service.service';
import { inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  
  const adminService = inject(AdminServiceService);
  const toastr = inject(ToastrService);
  const router = inject(Router);

  return next(req).pipe(catchError(err => {
      if([400,401,403].includes(err.status)){
        toastr.error(err.error.errorMessage,"Error");
        adminService.adminlogout();
      }
      else if([500,501,503].includes(err.status)){
          router.navigateByUrl('/MyErrorHandlerComponent');
      }
      const error = err.error?.message || err.statusText;
      return throwError(error);
    })
  );
};
