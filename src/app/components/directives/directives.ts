import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-directives',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './directives.html',
  styleUrl: './directives.css',
})
export class Directives {
  flag: boolean = true;
  num: number = 4;

  // carArr = ['Tata', 'Honda', 'Maruti', 'Hyundai'];
  carArr = [];

  employees = [
        { id: 101, name: 'Amit Sharma', role: 'Manager', salary: 85000, status: 'Active', gender: 'male' },
        { id: 102, name: 'Priya Verma', role: 'Developer', salary: 65000, status: 'Active', gender: 'female' },
        { id: 103, name: 'Rahul Mehta', role: 'Tester', salary: 38000, status: 'Inactive', gender: 'male' },
        { id: 104, name: 'Sneha Iyer', role: 'Developer', salary: 42000, status: 'Inactive', gender: 'female' },
        { id: 105, name: 'Karan Singh', role: 'Manager', salary: 52000, status: 'Active', gender: 'male' },
        { id: 106, name: 'Neha Gupta', role: 'Tester', salary: 72000, status: 'Active', gender: 'female' }
  ];

  tasks = [
	  { id: 1, title: 'Complete Angular assignment', completed: false },
	  { id: 2, title: 'Review pull requests', completed: true },
	  { id: 3, title: 'Prepare project report', completed: false },
	  { id: 4, title: 'Attend team meeting', completed: true },
	  { id: 5, title: 'Update documentation', completed: false },
	];

  status='All';
  toggle(task: any) {
    task.completed = !task.completed;
  }

  get newTasks() {
    if(this.status==='Completed') {
      return this.tasks.filter(t=>t.completed==true);
    }
    if(this.status==='Pending') {
      return this.tasks.filter(t=>t.completed==false);
    }
    return this.tasks;
  }

  get count() {
    return this.tasks.filter(t=>t.completed).length;
  }


  myStyle1 = { "color": "green", "backgroundColor": "red", "border": "3px dotted yellow" }
  myStyle2 = { "color": "blue", "backgroundColor": "yellow", "border": "3px dotted yellow" }
  get myFunction(){
    return {color: this.num%2==0? 'green':'black'};
  }

  //1.
  tasks2 = [
    { id: 1, title: 'Complete Angular assignment', completed: false },
    { id: 2, title: 'Review pull requests', completed: true },
    { id: 3, title: 'Prepare project report', completed: false },
    { id: 4, title: 'Attend team meeting', completed: true },
    { id: 5, title: 'Update documentation', completed: false },
  ];
  status2='All'
  get newTasks2(){
    if(this.status2=='Completed'){
      return this.tasks2.filter(t=>t.completed);
    }
    if(this.status2=='Pending'){
      return this.tasks2.filter(t=>!t.completed)
    }
    return this.tasks2
  }
  get count2(){
    return this.tasks2.filter(t=>t.completed).length
  }
  //2.
  products = [
    { id: 1, title: 'Mobiles', price: 2499, category: 'electronics', image: 'https://via.placeholder.com/100' },
    { id: 2, title: 'Smart Watch', price: 4999, category: 'electronics', image: 'https://via.placeholder.com/100' },
    { id: 3, title: 'Men T-Shirt', price: 799, category: 'fashion', image: 'https://via.placeholder.com/100' },
    { id: 4, title: 'Women Dress', price: 1599, category: 'fashion', image: 'https://via.placeholder.com/100' },
    { id: 5, title: 'Coffee Mug', price: 299, category: 'home', image: 'https://via.placeholder.com/100' }
  ];
  
  select = 'all';

  get categories(){
    return ['all',...new Set(this.products.map(p => p.category))]
  }

  get newProducts(){
    if(this.select=='all'){
      return this.products;
    }
    return this.products.filter(p=>p.category===this.select)
  }

  //3. 
  cartItems = [
    { id: 1, name: 'Wireless Headphones', price: 2499, qty: 1 },
    { id: 2, name: 'Smart Watch', price: 4999, qty: 2 },
    { id: 3, name: 'Bluetooth Speaker', price: 1999, qty: 1 },
    { id: 4, name: 'Power Bank', price: 1299, qty: 3 }
  ];
  
  increase(item: any) {
    item.qty++;
  }
  decrease(item: any) {
    if (item.qty > 1) {
      item.qty--;
    }
  }

  get total() {
  let totalprice = 0;
  for (let item of this.cartItems) {
    totalprice += item.price * item.qty;
  }
  return totalprice;
  }


}