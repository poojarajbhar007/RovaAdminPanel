import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { trigger, state, style, animate, transition } from '@angular/animations';
import { RouterOutlet } from '@angular/router';
import { CanvasJSAngularChartsModule } from '@canvasjs/angular-charts';
import { MatTooltipModule } from '@angular/material/tooltip';
import { menuList } from '../../../models/menuList';
import { PathServiceService } from '../../../services/path-service.service';

@Component({
  selector: 'app-side-nav',
  standalone: true,
  imports: [CommonModule,RouterOutlet,CanvasJSAngularChartsModule,MatTooltipModule],
  templateUrl: './side-nav.component.html',
  styleUrl: './side-nav.component.scss',
    animations:[
      trigger('slideInOut', [
        state('in', style({
          transform: 'translateX(0)'
        })),
        state('out', style({
          transform: 'translateX(-100%)'
        })),
        transition('in => out', animate('300ms ease-in-out')),
        transition('out => in', animate('300ms ease-in-out'))
      ])
    ]
})

export class SideNavComponent{

  constructor (private pathService:PathServiceService){}
  
  menus : menuList[]=[
    {
      name: { menuName: "Sellers", functionName: "sellerDashboard()" },
      menuList: [
          { menuName: 'Registration Request', functionName: 'registerRequest()' },
          { menuName: 'Products', functionName: 'products()' },
          { menuName: 'Reports', functionName: 'reports()' },
          { menuName: 'Suspend Seller', functionName: 'suspendSeller()' }
      ]
    },
    {
      name: { menuName: "Users", functionName: "UsersDashboard()" },
      menuList: [
        { menuName: 'Order History', functionName: 'OrderHistory()' },
        { menuName: 'Reports', functionName: 'reports()' },
        { menuName: 'Complaints', functionName: 'Complaints()' }
      ]
    },
    {
      name: { menuName: "Products", functionName: "ProductsDashboard()" },
      menuList: [
        { menuName: 'Status', functionName: 'Status()' },
        { menuName: 'Review', functionName: 'Review()' },
        { menuName: 'Sales', functionName: 'Sales()' }
      ]
    },
    {
      name: { menuName: "Orders", functionName: "OrdersDashboard()" },
      menuList: [
        { menuName: 'All Orders', functionName: 'AllOrders()' },
        { menuName: 'Order Status', functionName: 'OrderStatus()' },
      ]
    },
    {
      name: { menuName: "Orders", functionName: "OrdersDashboard()" },
      menuList: [
        { menuName: 'All Orders', functionName: 'AllOrders()' },
        { menuName: 'Order Status', functionName: 'OrderStatus()' },
      ]
    },
    {
      name: { menuName: "Notifications", functionName: "NotificationsDashboard()" },
      menuList: [
        { menuName: 'Send', functionName: 'Send()' },
        { menuName: 'Received', functionName: 'Received()' },
      ]
    }
  ];

  onLogoClick(){
    this.pathService.redirectToDashBoard();
  }
 
}
