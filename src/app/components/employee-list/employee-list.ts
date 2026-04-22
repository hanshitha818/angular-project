import { Component, inject, signal } from '@angular/core';
import { Employee2Service } from '../../services/employee2-service';

@Component({
  selector: 'app-employee-list',
  imports: [],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList {
  employeeService=inject(Employee2Service);
  employeeArr:any=signal([]);  //in future, when you assign a new value to a variable, automatically UI is updated
  ngOnInit(){
    this.employeeService.getAllEmployees().subscribe((response:any)=>{
      console.log(response);
      this.employeeArr.set(response);
    });
  }

}
