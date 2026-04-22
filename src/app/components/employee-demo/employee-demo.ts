import { Component } from '@angular/core';
import { EmployeeService } from '../../services/employee-service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-demo',
  imports: [FormsModule,
    CommonModule,
  ],
  templateUrl: './employee-demo.html',
  styleUrl: './employee-demo.css',
})
export class EmployeeDemo {
  constructor(private employeeService:EmployeeService){}

  employees:any[]=[]
  selectGender='All'
  ngOnInit(){
      this.changeTable();
  }

  changeTable(){
    if(this.selectGender=='All'){
      this.employees=this.employeeService.allEmployees();
    }
    if(this.selectGender=='Male'){
      this.employees=this.employeeService.maleEmployees();
    }
    if(this.selectGender=='Female'){
      this.employees=this.employeeService.femaleEmployees();
    }
  }
  

}
