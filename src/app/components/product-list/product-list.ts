import { Component } from '@angular/core';
import productData from './product-data';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import {NgxPaginationModule} from 'ngx-pagination';
import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';
import Snackbar from 'awesome-snackbar';
import { FormsModule } from '@angular/forms';
import { TextOnly } from "../../custom-directives/text-only";
//import message from './message-constant';
import { DisablePaste } from '../../custom-directives/disable-paste';
import { Zoomin } from '../../custom-directives/zoomin';



@Component({
  selector: 'app-product-list',
  imports: [CommonModule, FontAwesomeModule, NgxPaginationModule, FormsModule, TextOnly,Zoomin],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  productArr = productData;
  faStar = faStar;
  p = 1;
  searchText: any;

  sortAsc(){
    this.productArr.sort(((p1,p2)=>p1.price-p2.price));
  }

  sortDesc(){
    this.productArr.sort(((p1,p2)=>p2.price-p1.price));
  }

  //getCategories() {
  //  this.categories = [...new Set(this.productArr.map(p => p.category))];
  //}

  openSweetAlert(){
    Swal.fire('Good job!', 'You clicked the button!', 'success');
  }

  openSnackBar(){
    new Snackbar('Helloooo, Good Morning',
      { position: 'top-center', theme: 'light', timeout: 5000, actionText: 'X' }
    );
  }


  //searchText=''
  filterProducts(event:any){
    const searchText=event.target.value;
    this.productArr=productData.filter(product=>{
      return product.title.toLowerCase().includes(this.searchText.toLowerCase())
    })
  }

}

