import { Component ,OnInit} from '@angular/core';
interface Products {
  pname:string;
  imagePath:string;
  pdesc:string;
  price:number;
}
@Component({
  selector: 'app-sweets',
  standalone: false,
  templateUrl: './sweets.component.html',
  styleUrl: './sweets.component.css'
})
export class SweetsComponent implements OnInit {

  public products: Products[] = [
    {
      pname: 'Sweet 1',
      imagePath: 'assets/Pic-2.jpg',
      pdesc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 100
    },
    {
      pname: 'Sweet 2',
      imagePath: 'assets/Pic-2.jpg',
      pdesc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 200
    },
    {
      pname: 'Sweet 3',
      imagePath: 'assets/Pic-2.jpg',
      pdesc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 300
    },
    {
      pname: 'Sweet 4',
      imagePath: 'assets/Pic-2.jpg',
      pdesc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 400
    },
    {
      pname: 'Sweet 5',
      imagePath: 'assets/Pic-2.jpg',
      pdesc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 500
    },
    {
      pname: 'Sweet 6',
      imagePath: 'assets/Pic-2.jpg',
      pdesc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 600
    },
    {
      pname: 'Sweet 7',
      imagePath: 'assets/Pic-2.jpg',
      pdesc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 700
    },
    {
      pname: 'Sweet 8',
      imagePath: 'assets/Pic-2.jpg',
      pdesc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 800
    },
    {
      pname: 'Sweet 9',
      imagePath: 'assets/Pic-2.jpg',
      pdesc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 900
    }
  ];

  constructor() { }
  ngOnInit(): void {
      
  }

}
