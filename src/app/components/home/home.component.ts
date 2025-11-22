import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit, OnDestroy {

  public name:string = "Heidi Pickels";
  
  constructor(){
    console.log("Constructor called");
  }
  // component puttinapudu ee method call avutundi
  ngOnInit():void {
    console.log("Component initialized");
    console.log("Name is: " + this.name);
    let value = this.getAge();
    console.log("Age is: " + value);
  }

  getAge(){
    let year = new Date().getFullYear();
    return year - 2003;
  }
  // component sachipothunappudu ee method call avutundi
  ngOnDestroy():void {
    console.log("component sachipoyindhi sivagami... jai bahubali ...")
  }



}
