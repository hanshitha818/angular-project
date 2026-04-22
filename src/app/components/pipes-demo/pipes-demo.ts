import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
//import { Remaining } from '../../custom-pipes/remaining-pipe';
import { OrdinalPipe } from '../../custom-pipes/ordinal-pipe';
import { CreditcardPipe } from '../../custom-pipes/creditcard-pipe';
import { AgePipe } from '../../custom-pipes/age-pipe';
import { SalutationPipe } from '../../custom-pipes/salutation-pipe';
import { SearchPipe } from '../../custom-pipes/search-pipe';
import { MysortPipe } from '../../custom-pipes/mysort-pipe';

@Component({
  selector: 'app-pipes-demo',
  imports: [CommonModule, FormsModule,
    //Remaining,
    OrdinalPipe,
    CreditcardPipe,
    AgePipe,
    SalutationPipe,
    SearchPipe,
    MysortPipe
  ],
  templateUrl: './pipes-demo.html',
  styleUrl: './pipes-demo.css',
  standalone: true,
})
export class PipesDemo {
  userName: string = 'sAchIN tEnDuLKaR';
  salary: number = 5000;
  dateObj = new Date();
  user = { name: 'Hanshitha', age: 24, address: 'Virginia' };
  cars = ['Tata', 'Honda', 'Maruti', 'Hyundai', 'Mahindra'];

  msg = 'Good Morning';

  employees = [
    { id: 1, name: 'John', gender: 'Male', salary: 50000 },
    { id: 2, name: 'Emma', gender: 'Female', salary: 60000 },
    { id: 3, name: 'Raj', gender: 'Male', salary: 55000 },
    { id: 4, name: 'Sophia', gender: 'Female', salary: 70000 }
  ];

  text = '';

  arr=[10,20,30,40,50]
}