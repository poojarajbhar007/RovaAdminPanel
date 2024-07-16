import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class PathServiceService {
  constructor(private router:Router) { 
  }

  changeStyle(id:string){
    const element = document.getElementById(id);
    if (element) {
      element.style.color = 'rgb(20 122 20)';
      element.style.borderLeft = '2px solid rgb(20 122 20)';
      element.style.paddingLeft = '3%';
    }
  }

  removeStyle(){
    const IdList : string[] =['sellerDashboard','UsersDashboard','ProductsDashboard',
      'ProductsDashboard', 'OrdersDashboard','NotificationsDashboard','registerRequest',
      'products','sellerReports','suspendSeller','OrderHistory','userReports','Complaints',
      'Status','Review','Sales','AllOrders','OrderStatus','Send','Received'
    ]
    IdList.forEach((id)=>{
      const menuHeader = document.getElementById(id);
      if(menuHeader){
        menuHeader.style.color = '';
        menuHeader.style.borderLeft = 'none';
        menuHeader.style.paddingLeft = '0px';
      }
    });
    
  }

  redirectToDashBoard(){
    this.router.navigateByUrl('/dashboard');
    
  }

  sellerDashboard(){
    this.router.navigateByUrl('/dashboard/seller');
    this.removeStyle();
    this.changeStyle("sellerDashboard");
    
  }

  UsersDashboard(){
    this.router.navigateByUrl('/dashboard/user');
    this.removeStyle();
    this.changeStyle("UsersDashboard");
  }

  ProductsDashboard(){
    this.router.navigateByUrl('/dashboard/product');
    this.removeStyle();
    this.changeStyle("ProductsDashboard");
  }

  OrdersDashboard(){
    this.router.navigateByUrl('/dashboard/order');
    this.removeStyle();
    this.changeStyle("OrdersDashboard");
  }

  NotificationsDashboard(){
    this.router.navigateByUrl('/dashboard/notification');
    this.removeStyle();
    this.changeStyle("NotificationsDashboard");
  }

  registerRequest(){
    this.router.navigateByUrl('/dashboard/seller/registrationRequest');
    this.removeStyle();
    this.changeStyle("registerRequest");
  }

  products(){
    this.router.navigateByUrl('/dashboard/seller/sellersProduct');
    this.removeStyle();
    this.changeStyle("products");
  }

  sellerReports(){
    this.router.navigateByUrl('/dashboard/seller/sellerReport');
    this.removeStyle();
    this.changeStyle("sellerReports");
  }

  suspendSeller(){
    this.router.navigateByUrl('/dashboard/seller/suspendSeller');
    this.removeStyle();
    this.changeStyle("suspendSeller");
  }

  OrderHistory(){
    this.router.navigateByUrl('/dashboard/user/orderHistory');
    this.removeStyle();
    this.changeStyle("OrderHistory");
  }

  userReports(){
    this.router.navigateByUrl('/dashboard/user/userReport');
    this.removeStyle();
    this.changeStyle("userReports");
  }

  Complaints(){
    this.router.navigateByUrl('/dashboard/user/complaintes');
    this.removeStyle();
    this.changeStyle("Complaints");
  }

  Status(){
    this.router.navigateByUrl('/dashboard/product/status');
    this.removeStyle();
    this.changeStyle("Status");
  }

  Review(){
    this.router.navigateByUrl('/dashboard/product/review');
    this.removeStyle();
    this.changeStyle("Review");
  }

  Sales(){
    this.router.navigateByUrl('/dashboard/product/sales');
    this.removeStyle();
    this.changeStyle("Sales");
  }

  AllOrders(){
    this.router.navigateByUrl('/dashboard/order/allOrders');
    this.removeStyle();
    this.changeStyle("AllOrders");
  }

  OrderStatus(){
    this.router.navigateByUrl('/dashboard/order/orderStatus');
    this.removeStyle();
    this.changeStyle("OrderStatus");
  }

  Send(){
    this.router.navigateByUrl('/dashboard/notification/sendNotification');
    this.removeStyle();
    this.changeStyle("Send");
  }

  Received(){
    this.router.navigateByUrl('/dashboard/notification/receivedNotification');
    this.removeStyle();
    this.changeStyle("Received");
  }

}
