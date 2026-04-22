import { Component, signal } from '@angular/core';
//import { RouterOutlet } from '@angular/router';
import { Navbar } from "./components/navbar/navbar";
import { Categories } from "./components/categories/categories";
import { Carousel } from "./components/carousel/carousel";
import { Body } from "./components/body/body";
import { Footer } from "./components/footer/footer";
import { UserList } from "./components/user-list/user-list";
import { ProductList } from './components/product-list/product-list';
import { EmployeeCRUD } from "./components/employee-crud/employee-crud";
import { PipesDemo } from "./components/pipes-demo/pipes-demo";
import { ParentDemo } from "./components/parent-demo/parent-demo";
import { CategoryItem } from "./components/category-item/category-item";
import { EmpCrud } from "./components/emp-crud/emp-crud";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    Navbar,
    // Categories,
    // Carousel,
    Body,
    Footer,
    //UserList,
    //ProductList,
    //EmployeeCRUD,
    //PipesDemo,
    //ParentDemo,
    //Categories,
    //EmpCrud
],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Angular_project_1');
}
