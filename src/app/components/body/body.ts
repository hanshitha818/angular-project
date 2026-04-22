import { Component } from '@angular/core';
import { Databinding } from '../databinding/databinding';
import { Directives } from "../directives/directives";
import { MyModel } from "../my-model/my-model";
import { ProductList } from "../product-list/product-list";
import { UserList } from "../user-list/user-list";
import { PipesDemo } from '../pipes-demo/pipes-demo';
import { ParentDemo } from '../parent-demo/parent-demo';
import { CategoryItem } from '../category-item/category-item';
import { Categories } from "../categories/categories";
import { EmpCrud } from "../emp-crud/emp-crud";
import { MathDemo } from "../math-demo/math-demo";
import { EmployeeDemo } from "../employee-demo/employee-demo";
import { HttpDemo1 } from "../http-demo1/http-demo1";
import { StockList } from "../stock-list/stock-list";
import { CommentList } from "../comment-list/comment-list";
import { EmployeeList } from '../employee-list/employee-list';
import { ObservableDemo1 } from "../observable-demo1/observable-demo1";
import { ObservableDemo2 } from "../observable-demo2/observable-demo2";
import { ObservableDemo3 } from "../observable-demo3/observable-demo3";

@Component({
  selector: 'app-body',
  //imports: [Databinding],
  templateUrl: './body.html',
  styleUrl: './body.css',
  imports: [
    //PipesDemo,
    //ParentDemo,
    //Categories,
    //EmpCrud,
    //MathDemo,
    //EmployeeDemo,
    HttpDemo1,
    //CommentList,
    //EmployeeList,
    //ObservableDemo1,
    //ObservableDemo2,
    ObservableDemo3
],
})
export class Body {



}
