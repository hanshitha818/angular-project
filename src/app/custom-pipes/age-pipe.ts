import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'age',
})
export class AgePipe implements PipeTransform {
  transform(date:string): string {
    const todaysDate=new Date()
    const birthDate=new Date(date)
    let age=todaysDate.getFullYear()-birthDate.getFullYear();
    const monthOccured=todaysDate.getMonth()-birthDate.getMonth();
    if (monthOccured<0 || (monthOccured===0 && todaysDate.getDate()<birthDate.getDate())) {
      age=age-1;
    }
    return age+' years old';
  }
}
