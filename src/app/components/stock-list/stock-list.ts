import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-stock-list',
  imports: [
    CommonModule,
    //AsyncPipe,
  ],
  templateUrl: './stock-list.html',
  styleUrl: './stock-list.css',
})
export class StockList {
  api_url="http://endeavourtech.ddns.net:8095/stockanalytics/stocks/getAllStockFundamentalsJPA"

  //constructor(private httpClient:HttpClient){}  //or

  httpClient=inject(HttpClient);

  stockData: Observable<object>|undefined;

  ngOnInit(){
    this.stockData=this.httpClient.get(this.api_url);
  }
}
