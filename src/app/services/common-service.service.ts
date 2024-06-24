import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CommonServiceService {

  constructor() { }
  dropdownlist : any[] =[''];

  setDropdownMenu(list:string[]){
    this.dropdownlist = list;
  }

  getDropdownMenu(){
      return this.dropdownlist;
  }
}
