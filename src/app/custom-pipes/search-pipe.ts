import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'search',
})
export class SearchPipe implements PipeTransform {
  transform(employees:any[], searchText: string): any[] {
    if (!searchText) {
      return employees;
    }
    let result=[];
    let search=searchText.toLowerCase();

    for (let i=0;i<employees.length;i++) {
      let emp=employees[i];
      let name=emp.name.toLowerCase();
      let gender=emp.gender.toLowerCase();
      let id=emp.id.toString();
      let salary=emp.salary.toString();
      if (name.indexOf(search)!==-1 ||gender.indexOf(search)!==-1 ||id.indexOf(search)!==-1 ||salary.indexOf(search)!==-1) {
        result.push(emp);
      }
    }
  
    return result;
  }
}
