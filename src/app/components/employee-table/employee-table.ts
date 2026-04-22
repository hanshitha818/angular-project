import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-table.html',
  inputs: ['employees'],
  outputs: ['deleteEvent']
})
export class EmployeeTable {

  employees:any[]=[]; 

  deleteEvent=new EventEmitter<number>(); 
  delete(id:number) {
    this.deleteEvent.emit(id);
  }
}
