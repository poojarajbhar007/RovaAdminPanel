import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-my-error-handler',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-error-handler.component.html',
  styleUrl: './my-error-handler.component.scss'
})
export class MyErrorHandlerComponent implements OnInit {
    errormessage: string='';

    setErrorMessage(message:string){
      this.errormessage = message;
    }

    getErrorMessage(){
      return this.errormessage;
    }

    ngOnInit(): void {
      this.errormessage = this.getErrorMessage();
    }

}
