import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appDisablePaste]',
})
export class DisablePaste {
  @HostListener('paste',['$event'])
    onpaste(event:any){
    event.preventDefault
  }
  
}
