import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import Swal from 'sweetalert2';
import { NgZone } from '@angular/core';
import { EmployeeMessage } from '../../constants/message-constant';
import Snackbar from 'awesome-snackbar';
import { faTrash, faFile, faEdit } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-employee-crud',
  standalone: true,
  imports: [CommonModule, FormsModule, FontAwesomeModule],
  templateUrl: './employee-crud.html',
  styleUrls: ['./employee-crud.css'],
})
export class EmployeeCRUD {
  constructor(private zone: NgZone) {}
  employees = [
    { id: 1, name: 'John Smith', salary: 50000, department: 'IT', gender: 'Male' },
    { id: 2, name: 'Emma Johnson', salary: 62000, department: 'HR', gender: 'Female' },
    { id: 3, name: 'Raj Patel', salary: 55000, department: 'Finance', gender: 'Male' },
    { id: 4, name: 'Sophia Brown', salary: 70000, department: 'Marketing', gender: 'Female' },
    { id: 5, name: 'Michael Lee', salary: 48000, department: 'IT', gender: 'Male' },
    { id: 6, name: 'Olivia Davis', salary: 65000, department: 'Operations', gender: 'Female' },
    { id: 7, name: 'David Wilson', salary: 72000, department: 'Finance', gender: 'Male' },
    { id: 8, name: 'Ava Martinez', salary: 53000, department: 'HR', gender: 'Female' },
    { id: 9, name: 'Chris Anderson', salary: 60000, department: 'IT', gender: 'Male' },
    { id: 10, name: 'Isabella Thomas', salary: 68000, department: 'Marketing', gender: 'Female' }
  ];

  //delete
  deleteEmployee(id:number) {
    const confirmDelete=confirm("Hey Hanshitha, are you sure you want to delete?");
    if(confirmDelete){
      this.employees=this.employees.filter(emp=>emp.id!==id);
    }
  }
  //view
  selectedEmployee:any=null;
  viewEmployee(emp:any) {
    this.selectedEmployee=emp;
  }

  newEmployee = {id:0,name:'',salary:0,department:'',gender:''};
  //add
  addEmployee() {
  if(!this.newEmployee.id) {
    new Snackbar(EmployeeMessage.enterID);
    return;
  }

  if(this.employees.find(emp=>emp.id==this.newEmployee.id)) {
    new Snackbar(EmployeeMessage.IDexists);
    return; 
  }
  this.employees.push({...this.newEmployee});
  this.newEmployee={id:0,name:'',salary:0,department:'',gender:''};
  new Snackbar(EmployeeMessage.msg);
  }

faTrash=faTrash;
faEye=faFile;
faEdit=faEdit;

}