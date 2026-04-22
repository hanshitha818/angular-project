import { Directive, Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name:'remaining',
  //pure:false, //impure
})
// @Directive({
//   selector: '[appRemaining]',
// })
export class Remaining implements PipeTransform{
  constructor() {}
  transform(value: any) {
    return 100-value.length;
  }
}
