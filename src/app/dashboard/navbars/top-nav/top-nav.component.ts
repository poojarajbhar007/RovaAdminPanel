import { Component, OnInit } from '@angular/core';
import { AdminServiceService } from '../../../services/admin-service.service';
import { DropdownComponent } from '../../dropdown/dropdown.component';
import { DropdownList } from '../../../models/dropdownList';

@Component({
  selector: 'app-top-nav',
  standalone: true,
  imports: [DropdownComponent],
  templateUrl: './top-nav.component.html',
  styleUrl: './top-nav.component.scss'
})
export class TopNavComponent implements OnInit{
  adminname: string ='';
  Isvisible: boolean = false;
  constructor(private adminservice : AdminServiceService){}

  list : DropdownList[] =[
    {name:'Profile', functionname: 'profile',service:'adminservice' },
    {name:'Logout', functionname:'adminlogout',service:'adminservice'}
  ];

  onDropdownClick(){
    if(this.Isvisible){
      this.Isvisible = false
    }
    else{
      this.Isvisible = true
    }
  }

  ngOnInit(): void {
    this.adminname = this.adminservice.AdminName;
  }

}
