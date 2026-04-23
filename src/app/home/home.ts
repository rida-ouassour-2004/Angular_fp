import { Component } from '@angular/core';


@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  name:string="rida";
  prenom:string="ouassour";
  counter:number=0;
  decrement(){
    (this.counter)--
  }
  increment(){
    (this.counter)++
  }
  

}
