import { Component, OnInit } from '@angular/core';
import { AdminServiceService } from '../../../services/admin-service.service';

@Component({
  selector: 'app-top-nav',
  standalone: true,
  imports: [],
  templateUrl: './top-nav.component.html',
  styleUrl: './top-nav.component.scss'
})
export class TopNavComponent implements OnInit{
  name: string ='';
  constructor(private adminservice : AdminServiceService){}

  ngOnInit(): void {
    this.name = this.adminservice.AdminName;
  }

}
