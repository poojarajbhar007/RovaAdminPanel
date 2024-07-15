import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class PathServiceService {

  constructor(private router:Router) { }

  redirectToDashBoard(){
    this.router.navigateByUrl('/dashboard');
  }

}
