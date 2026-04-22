import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'ordinal',
})
export class OrdinalPipe implements PipeTransform {
  transform(n: number): string {
    const unitsPlace=n%10;
    const hundredsPlace = n%100;
    if (hundredsPlace>=11 && hundredsPlace<=13) {
      return n+'th';
    }
    if (unitsPlace===1) 
      {
        return n+'st';
      }
  if (unitsPlace===2) 
    {
      return n+'nd';
    }
  if (unitsPlace===3) 
    {
      return n+'rd';
    }

  return n+'th';
    }
  }
  

