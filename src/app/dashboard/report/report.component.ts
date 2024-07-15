import { Component, OnInit } from '@angular/core';
import { DashboardServicesService } from '../../services/dashboard-services.service';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { CanvasJSAngularChartsModule } from '@canvasjs/angular-charts';
import { months, dataPoints } from '../../models/constants';
import {faCircleCheck, faTruckFast, faCartFlatbed, faListCheck,
  faRightLeft, faCircleXmark,  faUserTie, faHourglass
 } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-report',
  standalone: true,
  imports: [FontAwesomeModule,CanvasJSAngularChartsModule],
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
  currentYearSales: any;
  dataPoints: dataPoints[] =[];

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

      await this.dashboardservice.getAllSalesCurrentYear();
      this.currentYearSales = this.dashboardservice.currentYearSalesReport
      this.createDataPoints();
      
    } 
    catch (error) {
      console.error('Error fetching data:', error);
    }
    finally {
      this.loading = false;
    }
  }

  createDataPoints(){
    let totalSalesInEachMonth =0;
    for (let month = 1; month <= 12; month++) {
      for(const key in this.currentYearSales){
        const orderDate = new Date(this.currentYearSales[key]['ordertime']);
        if((orderDate.getMonth() + 1) === month){
          totalSalesInEachMonth += this.currentYearSales[key]['totalAmount'];
        }
      }
      this.dataPoints.push({
        label: months[month],
        y: totalSalesInEachMonth
      });
      totalSalesInEachMonth =0;
    }
  }

  async approveSeller(phoneNumber:string){
    try{
      await this.dashboardservice.approveSeller(phoneNumber);
      this.sellerList = this.sellerList.filter((item: { phoneNumber: string; }) => item.phoneNumber !== phoneNumber);
      
    }
    catch(error){
      console.error('Error:', error);
    }
  }

  chartOptions = {
    title: {
      text: 'Current Year Sales Data',
    },
    theme: 'light',
    animationEnabled: true,
    exportEnabled: true,
    axisY: {
      includeZero: true,
      valueFormatString: '##0Rs',
    },
    data: [
      {
        type: 'column', 
        yValueFormatString: '##0Rs',
        color: 'rgb(20 122 20)',
        dataPoints: this.dataPoints,
      },
    ],
  };

}
