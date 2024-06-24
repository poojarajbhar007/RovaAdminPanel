import { CanActivateFn,Router } from '@angular/router';
import { AdminServiceService } from './admin-service.service';
import { inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

export const authGuard: CanActivateFn = (route, state) => {
  const adminService = inject(AdminServiceService);
  const router = inject(Router);
  const toastr = inject(ToastrService);

  if(adminService.IsLogged){
    return true;
  }
  else{
    toastr.error("Unauthorized access","Error");
    router.navigate(['/']);
    return false;
  }
};
