import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-databinding',
  imports: [
    FormsModule //for using ngModule(2way binding)
  ],
  templateUrl: './databinding.html',
  styleUrl: './databinding.css',
})
export class Databinding {
  myName="Hanshitha";
  img_src="https://www.shutterstock.com/image-photo/sun-sets-behind-mountain-ranges-600nw-2479236003.jpg";
  flag=false;
  max_allowed=20;
  toggleFlag(){
    this.flag=!this.flag; //changing flag value from true to false and vice versa
  }
  //1
  flag2=false;
  toggleParagraph(){
    this.flag2=!this.flag2;
  }
  //2
  state=""
  dropChange(event:any){
    this.state=event?.target.value;
  }
  //3
  pass=true;
  togglePassword(){
    this.pass=!this.pass;
  }

  //4
  c=0;
  increment(){
    this.c++;
  }
  decrement(){
    this.c--;
  }
  reset(){
    this.c=0;
  }
//5
  celsius=0;

  //6
  currTime:any;
  greet='';
  greetUser(){
  if((this.currTime>6) && (this.currTime<12)){
    this.greet= "Good Morning"
  }
  else if(this.currTime>12 && this.currTime<18){
    this.greet="Good Afternoon";
  }
  else{
    this.greet="Good Evening";
  }
}

//7
inputText=''
char=0
word=0
rem=0
countChar(){
  this.char=this.inputText.length;
}
countWords(){
  this.word=this.inputText.split(' ').length;
}
countRemaining(){
  this.rem=100-this.inputText.length
}

addResult: number | undefined ;
addition(val1: string, val2: string) {
  this.addResult = +val1 + +val2;
}}
