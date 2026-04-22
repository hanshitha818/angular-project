import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Employee } from '../models/employee';

@Injectable({
  providedIn: 'root',
})
export class Employee2Service {
  httpClient=inject(HttpClient);
  // getAllEmployees(){
  //   return this.httpClient.get('http://localhost:3000/employees') 
  // }

//   getAllEmployees(): Observable<Employee2Service[]> {
//     return this.httpClient.get<Employee2Service[]>('http://localhost:3000/employees').pipe(
//       map((responseArr: Employee2Service[]) => {
//         return responseArr.map((responseObj: Employee2Service) => new Employee2Service(responseObj));
//       })
//     );
//  }

getAllEmployees(): Observable<Employee[]> {
  return this.httpClient.get<Employee[]>(
    'http://localhost:3000/employees'
  );
}

}
