import { Component, OnInit } from '@angular/core';
import { DashboardServicesService } from '../../services/dashboard-services.service';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome'
import {faCircleCheck, faTruckFast, faCartFlatbed, faListCheck,
  faRightLeft, faCircleXmark,  faUserTie, faHourglass
 } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-report',
  standalone: true,
  imports: [FontAwesomeModule],
  templateUrl: './report.component.html',
  styleUrl: './report.component.scss'
})
export class ReportComponent implements OnInit{

  facirclecheck = faCircleCheck;
  fatruckfast = faTruckFast;
  facartflatbed =faCartFlatbed;
  falistcheck = faListCheck;
  farightleft = faRightLeft;
  facirclexmark = faCircleXmark;
  fausertie = faUserTie;
  fahourglass = faHourglass;
  loading: boolean = false;

  constructor(private dashboardservice: DashboardServicesService 
  ){}

  cancelledCount: number| undefined;
  shippedCount:number|undefined;
  deliveredCount:number|undefined;
  processingCount:number| undefined;
  returnCount: number | undefined;
  sellerList:any;

  async ngOnInit(): Promise<void> {
    this.loading = true;
    try {
      await this.dashboardservice.cancelledOrders();
      this.cancelledCount = this.dashboardservice.cancelledCount;

      await this.dashboardservice.deliveredOrders();
      this.deliveredCount = this.dashboardservice.deliveredCount;

      await this.dashboardservice.processingOrders();
      this.processingCount = this.dashboardservice.processingCount;

      await this.dashboardservice.returnedOrders();
      this.returnCount = this.dashboardservice.returnedCount;

      await this.dashboardservice.shippedOrders();
      this.shippedCount = this.dashboardservice.shippedCount;

      await this.dashboardservice.getAllSellerNotApproved();
      this.sellerList = this.dashboardservice.sellersList;
    } 
    catch (error) {
      console.error('Error fetching data:', error);
    }
    finally {
      this.loading = false;
    }
  }

}
