import { Component } from '@angular/core';
import {AdminServiceService} from '../services/admin-service.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  constructor(private adminservice: AdminServiceService ){}
}
