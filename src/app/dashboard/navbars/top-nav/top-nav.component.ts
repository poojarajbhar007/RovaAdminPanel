import { Component, OnInit, ViewChild } from '@angular/core';
import { AdminServiceService } from '../../../services/admin-service.service';
import { DropdownComponent } from '../../dropdown/dropdown.component';
import { DropdownList } from '../../../models/dropdownList';
import { SideNavComponent } from '../side-nav/side-nav.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {faCaretDown } from '@fortawesome/free-solid-svg-icons';


@Component({
  selector: 'app-top-nav',
  standalone: true,
  imports: [DropdownComponent,SideNavComponent,FontAwesomeModule],
  templateUrl: './top-nav.component.html',
  styleUrl: './top-nav.component.scss'
})
export class TopNavComponent implements OnInit{
  faCaretDown = faCaretDown;

  adminname: string ='';
  Isvisible: boolean = false;
  menuIcon: any;
  constructor(private adminservice : AdminServiceService){}
  @ViewChild(SideNavComponent) sideNavComponent!: SideNavComponent;

  onMenuClick() {
    if (this.sideNavComponent) {
      this.sideNavComponent.toggleVisibility();
    }
    this.menuIcon = document.getElementById('menuIcon');
    if(this.sideNavComponent.IsToggleClicked){
      this.menuIcon.style.color='grey';
    }
    else{
      this.menuIcon.style.color='#215417';
    }
    
  }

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
