import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AdminServiceService } from '../services/admin-service.service';

@Component({
  selector: 'app-my-error-handler',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-error-handler.component.html',
  styleUrl: './my-error-handler.component.scss'
})
export class MyErrorHandlerComponent implements OnInit {
    errormessage: string='';

    constructor(private adminservice: AdminServiceService){}
    
    ngOnInit(): void {
      this.errormessage = this.adminservice.ErrorMessage;
    }

}
