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

  sellerDashboard(){
    this.router.navigateByUrl('/dashboard/seller');
  }

  UsersDashboard(){
    this.router.navigateByUrl('/dashboard/user');
  }

  ProductsDashboard(){
    this.router.navigateByUrl('/dashboard/product');
  }

  OrdersDashboard(){
    this.router.navigateByUrl('/dashboard/order');
  }

  NotificationsDashboard(){
    this.router.navigateByUrl('/dashboard/notification');
  }

  registerRequest(){
    this.router.navigateByUrl('/dashboard/seller/registrationRequest');
  }

  products(){
    this.router.navigateByUrl('/dashboard/seller/sellersProduct');
  }

  sellerReports(){
    this.router.navigateByUrl('/dashboard/seller/sellerReport');
  }

  suspendSeller(){
    this.router.navigateByUrl('/dashboard/seller/suspendSeller');
  }

  OrderHistory(){
    this.router.navigateByUrl('/dashboard/user/orderHistory');
  }

  userReports(){
    this.router.navigateByUrl('/dashboard/user/userReport');
  }

  Complaints(){
    this.router.navigateByUrl('/dashboard/user/complaintes');
  }

  Status(){
    this.router.navigateByUrl('/dashboard/product/status');
  }

  Review(){
    this.router.navigateByUrl('/dashboard/product/review');
  }

  Sales(){
    this.router.navigateByUrl('/dashboard/product/sales');
  }

  AllOrders(){
    this.router.navigateByUrl('/dashboard/order/allOrders');
  }

  OrderStatus(){
    this.router.navigateByUrl('/dashboard/order/orderStatus');
  }

  Send(){
    this.router.navigateByUrl('/dashboard/notification/sendNotification');
  }

  Received(){
    this.router.navigateByUrl('/dashboard/notification/receivedNotification');
  }

}
