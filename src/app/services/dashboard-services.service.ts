import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { async } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DashboardServicesService {

  constructor(private http : HttpClient, private router:Router) { 

  }


  cancelledCount:number| undefined;
  returnedCount:number|undefined;
  shippedCount:number|undefined;
  deliveredCount:number|undefined;
  returnedOrderCount:number|undefined;
  processingCount:number| undefined;
  sellersList:any;

  async cancelledOrders(){
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    try {
      const res: any = await this.http.get("https://developement_rovo.acelucid.com/api/AdminService/GetAllCancelledOrderByCurrentMonth", { headers }).toPromise();

      if (res.success) {
        this.cancelledCount = res.response.length;
      } 
    } catch (error) {
      console.error('HTTP Error:', error);
    }
  }

  async returnedOrders(){
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    try {
      const res: any = await this.http.get("https://developement_rovo.acelucid.com/api/AdminService/GetAllReturnedOrders", { headers }).toPromise();

      if (res.success) {
        let currentDate = new Date();
        let currentYear = currentDate.getFullYear();
        let currentMonth = currentDate.getMonth();
        this.returnedCount = res.response.filter((item: any) => {
          let userDate = new Date(item.date);
          return userDate.getFullYear() === currentYear && userDate.getMonth() === currentMonth;
        }).length;
      } 
    } catch (error) {
      console.error('HTTP Error:', error);
    }
  }
  
  async shippedOrders(){
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    try {
      const res: any = await this.http.get("https://developement_rovo.acelucid.com/api/AdminService/GetAllShippedOrderByCurrentMonth", { headers }).toPromise();

      if (res.success) {
        this.shippedCount = res.response.length;
      } 
    } catch (error) {
      console.error('HTTP Error:', error);
    }
  }

  async processingOrders(){
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    try {
      const res: any = await this.http.get("https://developement_rovo.acelucid.com/api/AdminService/GetAllProcessingOrderByCurrentMonth", { headers }).toPromise();

      if (res.success) {

        this.processingCount = res.response.length;
      } 
    } catch (error) {
      console.error('HTTP Error:', error);
    }
  }

  async deliveredOrders(){
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    try {
      const res: any = await this.http.get("https://developement_rovo.acelucid.com/api/AdminService/GetAllSalesByCurrentYear", { headers }).toPromise();

      if (res.success) {

        this.deliveredCount = res.response.length;
      } 
    } catch (error) {
      console.error('HTTP Error:', error);
    }
  }

  async getAllSellerNotApproved(){
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    try {
      const res: any = await this.http.post("https://developement_rovo.acelucid.com/api/AdminService/GetAllNonAcceptedSellers", { headers }).toPromise();

      if (res.success) {
        this.sellersList = res.response;
      } 
    } catch (error) {
      console.error('HTTP Error:', error);
    }
  }
  
}
