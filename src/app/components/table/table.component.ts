import { Component,OnInit } from '@angular/core';

interface Products {
  pname:string;
  imagePath:string;
  pdesc:string;
  price:number;
}

@Component({
  selector: 'app-table',
  standalone: false,
  templateUrl: './table.component.html',
  styleUrl: './table.component.css'
})
export class TableComponent implements OnInit {

  public products:Products[] = [
  { 
     pname: "Avakaya",
     imagePath:"assets/Pic-2.jpg", 
     pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
     price: 150 
  },
  { 
    pname: "Magaya", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 150 
  },
  { 
    pname: "Usirikaya (Amla Pickle)", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 150 
  },
  { 
    pname: "Mamidikaya Thokku", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 150 
  },
  { 
    pname: "Dosavakaya", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 150 
  },
  { 
    pname: "Gongura Nilava Pachadi", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 150 
  },
  { 
    pname: "Nimmakaya Pachadi (Lemon)", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 150 
  },
  { 
    pname: "Usirikaya Thokku Pachadi", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 150 
  },
  { 
    pname: "Allam Pachadi (Ginger)", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 150 
  },
  { 
    pname: "Tomato Nilava Pachadi", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 150 
  },
  { 
    pname: "Pulihora Gongura Pachadi", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 150 
  },
  { 
    pname: "Chintakaya (Tamarind) Pachadi", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 150 
  },
  { 
    pname: "Pandu Mirapakaya Pachadi", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 150 
  },
  { 
    pname: "Vankaya Pachadi (Brinjal)", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 150 
  },
  { 
    pname: "Bendakaya Pachadi (Lady Finger)", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 150 
  },
  { 
    pname: "Mulakkada Pachadi (Drumstick)", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 150 
  },
  { 
    pname: "Beerakaya Pachadi (Ridge Gourd)", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 150 
  },
  { 
    pname: "Kakarakaya Pachadi (Bitter Gourd)", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 150 
  },
  { 
    pname: "Dondakaya Pachadi (Ivy Gourd)", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 150 
  },
  { 
    pname: "Kobbari Pachadi (Coconut)", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 150 
  },
  { 
    pname: "Pachi Mirapakaya Pachadi", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 150 
  },
  { 
    pname: "Karivepaku Pachadi (Curry Leaves)", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 150 
  },
  { 
    pname: "Pudina Pachadi (Mint)", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 150 
  },
  { 
    pname: "Kothimeera Pachadi (Coriander)", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 150 
  },
  { 
    pname: "Dosakaya Pachadi (Yellow Cucumber)", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 150 
  },
  { 
    pname: "Sorakaya Pachadi (Bottle Gourd)", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 150 
  },
  { 
    pname: "Pottukadalu Pachadi (Roasted Gram)", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 150 
  },
  { 
    pname: "Sakinala Avakaya", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 150 
  },
  { 
    pname: "Pandu Mamidi Uragaya", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 150 
  },
  { 
    pname: "Endu Mirapakaya Pachadi", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 150 
    }
 ];

  constructor() { }

  ngOnInit(): void {
  }

}
