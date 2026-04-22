import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { concatMap, forkJoin, mergeMap, of } from 'rxjs';

@Component({
  selector: 'app-observable-demo2',
  imports: [],
  templateUrl: './observable-demo2.html',
  styleUrl: './observable-demo2.css',
})
export class ObservableDemo2 {
  httpClient=inject(HttpClient);
  ngOnInit(){
    //this.forkjoin_demo();
    //this.mergemap_demo();
    this.concatMap_demo();
  }
  forkjoin_demo(){
    let api1=this.httpClient.get('https://jsonplaceholder.typicode.com/users')
    let api2=this.httpClient.get('https://jsonplaceholder.typicode.com/comments')

    forkJoin([api1,api2]).subscribe((responseArr)=>{
      console.log(responseArr);
    });
  }
    mergemap_demo(){
      let usersPublisher = of(1, 2, 3, 4);
      usersPublisher.pipe(mergeMap((userId)=>{
        return this.httpClient.get(`https://fakestoreapi.com/carts/${userId}`)
      })).subscribe(cartInfo=>{
        console.log(cartInfo);
      })
    }

    concatMap_demo(){
      let usersPublisher = of(1, 2, 3, 4);
      usersPublisher.pipe(concatMap((userId)=>{
        return this.httpClient.get(`https://fakestoreapi.com/carts/${userId}`)
      })).subscribe(cartInfo=>{
        console.log(cartInfo);
      })
    }
  
}


