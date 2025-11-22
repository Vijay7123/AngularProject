import { Component ,OnInit } from '@angular/core';

interface Products {
  pname:string;
  imagePath:string;
  pdesc:string;
  price:number;
}

@Component({
  selector: 'app-pickels',
  standalone: false,
  templateUrl: './pickels.component.html',
  styleUrl: './pickels.component.css'
})
export class PickelsComponent implements OnInit {

  public products:Products[] = [
  { 
     pname: "Mamaidi Avakaya",
     imagePath:"assets/Pic-2.jpg", 
     pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
     price: 150 
  },
  { 
    pname: "Magaya", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 250 
  },
  { 
    pname: "Usirikaya (Amla Pickle)", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 350 
  },
  { 
    pname: "Mamidikaya Thokku", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 450 
  },
  { 
    pname: "Dosavakaya", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 550 
  },
  { 
    pname: "Gongura Nilava Pachadi", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 650 
  },
  { 
    pname: "Nimmakaya Pachadi (Lemon)", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 750 
  },
  { 
    pname: "Usirikaya Thokku Pachadi", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 850 
  },
  { 
    pname: "Allam Pachadi (Ginger)", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 950 
  },
  { 
    pname: "Tomato Nilava Pachadi", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 1050 
  },
  { 
    pname: "Pulihora Gongura Pachadi", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 1150 
  },
  { 
    pname: "Chintakaya (Tamarind) Pachadi", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 1250 
  },
  { 
    pname: "Pandu Mirapakaya Pachadi", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 1350 
  },
  { 
    pname: "Vankaya Pachadi (Brinjal)", 
    imagePath: "assets/Pic-2.jpg", 
    pdesc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam dolorum harum sint! Amet, explicabo doloribus!", 
    price: 1450 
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
  public totalProducts:number = this.products.length;

  constructor() { }

  ngOnInit(): void {
    console.log("pickes unnai rajamatha");
  }

}



