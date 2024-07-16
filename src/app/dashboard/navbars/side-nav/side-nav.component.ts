import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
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

export class SideNavComponent implements OnInit{

  constructor (private pathService:PathServiceService){}

  ngOnInit(): void {
    this.createFunctionsFromList()
  }
  
  dynamicFunctions: { [key: string]: Function } = {};

  menus : menuList[]=[
    {
      name: { menuName: "Sellers", functionName: "sellerDashboard" },
      menuList: [
          { menuName: 'Registration Request', functionName: 'registerRequest' },
          { menuName: 'Products', functionName: 'products' },
          { menuName: 'Reports', functionName: 'sellerReports' },
          { menuName: 'Suspend Seller', functionName: 'suspendSeller' }
      ]
    },

    {
      name: { menuName: "Users", functionName: "UsersDashboard" },
      menuList: [
        { menuName: 'Order History', functionName: 'OrderHistory' },
        { menuName: 'Reports', functionName: 'userReports' },
        { menuName: 'Complaints', functionName: 'Complaints' }
      ]
    },

    {
      name: { menuName: "Products", functionName: "ProductsDashboard" },
      menuList: [
        { menuName: 'Status', functionName: 'Status' },
        { menuName: 'Review', functionName: 'Review' },
        { menuName: 'Sales', functionName: 'Sales' }
      ]
    },

    {
      name: { menuName: "Orders", functionName: "OrdersDashboard" },
      menuList: [
        { menuName: 'All Orders', functionName: 'AllOrders' },
        { menuName: 'Order Status', functionName: 'OrderStatus' },
      ]
    },

    {
      name: { menuName: "Notifications", functionName: "NotificationsDashboard" },
      menuList: [
        { menuName: 'Send', functionName: 'Send' },
        { menuName: 'Received', functionName: 'Received' },
      ]
    }
  ];

  onLogoClick(){
    this.pathService.redirectToDashBoard();
  }
  
  createFunctionsFromList(): void {
    const service: any = this.pathService;

    //for main menu
    this.menus.forEach((item) => {
        const functionName = item.name.functionName;
        this.dynamicFunctions[item.name.functionName] = () => {
          //checking if the method exist in the service or not  
          if (typeof service[functionName] === 'function') {
            service[functionName]();
          } else {
            console.error(`Function ${functionName} does not exist on ${service}`);
          }
        };
      });

    //for menu's options
    this.menus.forEach((item) => {
      item.menuList.forEach((option)=>{
        const functionName = option.functionName; 
        this.dynamicFunctions[option.functionName] = () => {
          //checking if the method exist in the service or not  
          if (typeof service[functionName] === 'function') {
            service[functionName]();
          } else {
            console.error(`Function ${functionName} does not exist on ${service}`);
          }
        };
      })
    });
  }

  callFunctionByName(functionName: string): void {
    const func = this.dynamicFunctions[functionName];
    if (func) {
      func();
    } else {
      console.error(`Function ${functionName} does not exist`);
    }
  }
 
}
