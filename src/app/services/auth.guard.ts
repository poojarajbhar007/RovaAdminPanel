import { CanActivateFn,Router } from '@angular/router';
import { AdminServiceService } from './admin-service.service';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const adminService = inject(AdminServiceService);
  const router = inject(Router);

  if(adminService.IsLogged){
    return true;
  }
  else{
    router.navigate(['/']);
    return false;
  }
};
