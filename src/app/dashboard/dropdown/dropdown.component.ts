import { Component, Input, OnInit } from '@angular/core';
import { AdminServiceService } from '../../services/admin-service.service';
import { DropdownList } from '../../models/dropdownList';

@Component({
  selector: 'app-dropdown',
  standalone: true,
  imports: [],
  templateUrl: './dropdown.component.html',
  styleUrl: './dropdown.component.scss'
})
export class DropdownComponent implements OnInit {
  
  constructor (private adminservice: AdminServiceService){}
   
  @Input() dropdwnNameList : DropdownList[]=[];
 
  //to store all functions that is created dynamically according to the provided list.
  //key will be function name and value will be whole function
  dynamicFunctions: { [key: string]: Function } = {};

  //function to create dynamic functions
  createFunctionsFromList(): void {
    this.dropdwnNameList.forEach((item) => {
      if (item.service === 'adminservice') {
        const service: any = this.adminservice;

        const functionName = item.functionname;
        this.dynamicFunctions[item.functionname] = () => {
          //checking if the method exist in the service or not  
          if (typeof service[functionName] === 'function') {
            service[functionName]();
          } else {
            console.error(`Function ${functionName} does not exist on ${item.service}`);
          }
        };
      }
    });
  }

  callFunctionByName(functionName: string): void {
    const func = this.dynamicFunctions[functionName];
    if (func) {
      func();
    } else {
      console.error(`Function ${functionName} does not exist`);
    }
  }


  ngOnInit(): void {
    this.createFunctionsFromList();
    
  };

}
