import { Component } from '@angular/core';

interface Products {
  pname:string;
  imagePath:string;
  pdesc:string;
  price:number;
}
@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent{

}
