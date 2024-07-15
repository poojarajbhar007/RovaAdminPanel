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
    {name:"Sellers", menuList :['Registration Request','Products', 'Reports','Suspend Seller'] },
    {name:"Users", menuList :['Order History','Reports','Complaints'] },
    {name:"Products", menuList :['Status','Review', 'Sales'] },
    {name:"Orders", menuList :['All Orders','Order Status'] },
    {name:"Notifications", menuList :['Send','Received',] }
  ];

  onLogoClick(){
    this.pathService.redirectToDashBoard();
  }
 
}
