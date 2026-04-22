import { Component, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-add',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './employee-add.html',
  inputs: [],                  
  outputs: ['addEvent']       
})
export class EmployeeAdd {
  addEvent=new EventEmitter<any>();

  newEmployee = {
    id:0,
    name:'',
    salary:0,
    department:''
  };

  add() {
    this.addEvent.emit(this.newEmployee);
    this.newEmployee={
      id:0,
      name:'',
      salary:0,
      department:''
    };
  }
}