import { HttpInterceptorFn } from '@angular/common/http';
import { throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AdminServiceService } from '../admin-service.service';
import { inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  
  const adminService = inject(AdminServiceService);
  const toastr = inject(ToastrService);

  return next(req).pipe(catchError(err => {
      if([400,401,403].includes(err.status)){
        toastr.error(err.error.errorMessage,"Error");
        adminService.adminlogout();
      }
      else if([500,501,503].includes(err.status)){
          adminService.navigateToErrorPage(err.error.errorMessage);
      }
      const error = err.error?.message || err.statusText;
      return throwError(error);
    })
  );
};
