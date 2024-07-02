import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import {AdminServiceService} from '../services/admin-service.service';



@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})

export class LoginComponent {

  constructor(private adminservice: AdminServiceService ){}

  error : any;
  success: any;
  
  email = new FormControl('',[
    Validators.required,
    Validators.email
  ]);

  password = new FormControl('',[
    Validators.required,
    Validators.minLength(8),
    Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[\W_]).+$/)
  ]);

  loginForm = new FormGroup({
    email : this.email,
    password: this.password
  });

  submit(){
    if(this.loginForm.valid){
        try{
            this.adminservice.adminlogin(this.email.value,this.password.value)
            
        }
        catch(error){
            console.log("Error "+error);
        }
    }
    else{
        console.log("form is not valid");
    }
  }
}
