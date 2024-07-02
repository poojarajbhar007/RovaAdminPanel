import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class DashboardServicesService {

  constructor(private http : HttpClient, private router:Router) { 

  }

  dashboardOnload(){
    
  }
}
