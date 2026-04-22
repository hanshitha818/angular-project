import { Directive, HostBinding, HostListener } from '@angular/core';

@Directive({
  selector: '[appTextOnly]',
})
export class TextOnly {
  @HostBinding('style.background-color')
  myBgColor:string=''

  @HostListener('keyup',['$event'])
  handleKeyUp(event:any){
    const value=event.target.value;
    let regex=new RegExp(/^[a-z]+$/);
    if(!value){
      this.myBgColor='white'
    }
    if(!regex.test(value)){
      this.myBgColor='red'
    }
    else{
      this.myBgColor='green'
    }
  }
}
