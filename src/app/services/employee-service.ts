import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  employees = [
    { id: 1, name: 'John', gender: 'male', salary: 50000 },
    { id: 2, name: 'Emma', gender: 'female', salary: 60000 },
    { id: 3, name: 'David', gender: 'male', salary: 55000 },
    { id: 4, name: 'Sophia', gender: 'female', salary: 65000 }
  ];

  allEmployees(){
    return this.employees;
  }
  maleEmployees(){
    return this.employees.filter(e=>e.gender=="male");
  }
  femaleEmployees(){
    return this.employees.filter(e=>e.gender=="female");
  }

}
