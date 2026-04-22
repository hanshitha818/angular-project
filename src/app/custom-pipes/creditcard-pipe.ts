import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'creditcard',
})
export class CreditcardPipe implements PipeTransform {
  transform(value: string): string {
  let result='';
  for (let i=0;i<value.length;i++) {
    if (i>0 && i%4==0) {
      result+='-';
    }
    result+=value[i];
  }
  return result;
  }
}
