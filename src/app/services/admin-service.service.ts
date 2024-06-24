import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CookieService} from 'ngx-cookie-service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root'
})
export class AdminServiceService {

  IsLogged: boolean = false;
  AdminEmail : string='';
  AdminName : string='user';
  AdminPhoneNumber : string='';
  ErrorMessage : string='';

  constructor(private http : HttpClient, 
    private cookieService: CookieService,
    private router:Router,
    private tostr : ToastrService
  ) { }

  adminlogin(email:any, password:any){
    const body = { email, password };

    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    this.http.post("https://developement_rovo.acelucid.com/api/AdminService/Login",body, { headers }).subscribe((res:any)=>{
      if(res.success){
            this.tostr.success("Login Successfully");
            this.setToken(res.response.message);
            this.AdminEmail = res.response.email;
            this.AdminName = res.response.name;
            this.AdminPhoneNumber = res.response.phoneNumber;
            this.router.navigateByUrl('/dashboard');
            this.IsLogged = true;
        }
    });
  }

  setToken(token: string): void{
      this.cookieService.set('token', token);
  }

  getToken(): string{
    return this.cookieService.get('token');
  }

  removeToken(): void{
     this.cookieService.delete('token');
  }

  adminlogout(){
    this.removeToken();
    this.router.navigateByUrl('/');
    this.IsLogged = false;
  }

  navigateToErrorPage(err:string){
    this.ErrorMessage = err;
    this.router.navigateByUrl('/MyErrorHandlerComponent');
  }
}
