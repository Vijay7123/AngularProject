import { Component } from '@angular/core';
interface Products {
  pname:string;
  imagePath:string;
  pdesc:string;
  price:number;
}
@Component({
  selector: 'app-powders',
  standalone: false,
  templateUrl: './powders.component.html',
  styleUrl: './powders.component.css'
})
export class PowdersComponent {

  public products: Products[] = [
    {
      pname: 'Powder 1',
      imagePath: 'assets/Pic-2.jpg',
      pdesc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 100
    },
    {
      pname: 'Powder 2',
      imagePath: 'assets/Pic-2.jpg',
      pdesc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 200
    },
    {
      pname: 'Powder 3',
      imagePath: 'assets/Pic-2.jpg',
      pdesc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 300
    },
    {
      pname:'Powder 4',
      imagePath: 'assets/Pic-2.jpg',
      pdesc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 400
    },
    {
      pname: 'Powder 5',
      imagePath: 'assets/Pic-2.jpg',
      pdesc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 500
    },
    {
      pname: 'Powder 6',
      imagePath: 'assets/Pic-2.jpg',
      pdesc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 600
    },
    {
      pname: 'Powder 7',
      imagePath: 'assets/Pic-2.jpg',
      pdesc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 700
    },
    {
      pname: 'Powder 8',
      imagePath: 'assets/Pic-2.jpg',
      pdesc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 800
    },
    {
      pname: 'Powder 9',
      imagePath: 'assets/Pic-2.jpg',
      pdesc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 900
    }
  ];

}
