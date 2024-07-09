import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AdminServiceService } from './services/admin-service.service';
import { TopNavComponent } from './dashboard/navbars/top-nav/top-nav.component';
import { SideNavComponent } from './dashboard/navbars/side-nav/side-nav.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,TopNavComponent,SideNavComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  constructor(private adminservice: AdminServiceService ){}
  title = 'RovaAdmin';

  IsLoggedIn:boolean= this.adminservice.IsLogged;
 
}
