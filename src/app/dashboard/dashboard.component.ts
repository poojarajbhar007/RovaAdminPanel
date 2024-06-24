import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import {AdminServiceService} from '../services/admin-service.service';
import { TopNavComponent } from './navbars/top-nav/top-nav.component';
import { SideNavComponent } from './navbars/side-nav/side-nav.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule,RouterModule,TopNavComponent,SideNavComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {

  constructor(private adminservice: AdminServiceService 
  ){}

  
}
