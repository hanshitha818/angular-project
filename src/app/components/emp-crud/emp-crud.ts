import { Component } from '@angular/core';
import { EmployeeAdd } from '../employee-add/employee-add';
import { EmployeeTable } from '../employee-table/employee-table';
 

@Component({
  selector: 'app-emp-crud',
  imports: [EmployeeAdd,
    EmployeeTable
  ],
  templateUrl: './emp-crud.html',
  styleUrl: './emp-crud.css',
})
export class EmpCrud {

  employees = [
    { id: 1, name: 'John', salary: 50000, department: 'IT' },
    { id: 2, name: 'Emma', salary: 60000, department: 'HR' }
  ];

  addEmployee(emp:any) {
    this.employees=[...this.employees,emp];
  }

  deleteEmployee(id:number) {
    this.employees=this.employees.filter(e=>e.id!==id);
  }


}
