import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TopNavComponent } from './navbars/top-nav/top-nav.component';
import { SideNavComponent } from './navbars/side-nav/side-nav.component';
import { DashboardServicesService } from '../services/dashboard-services.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule,RouterOutlet,TopNavComponent,SideNavComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {

  constructor(private dashboardservice: DashboardServicesService 
  ){}

  
}
