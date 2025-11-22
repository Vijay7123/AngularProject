import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent { 

  public navs=[
    { name: 'Home', 
      link: '/home',
      sub: []
    },
    { name:'About',
      link:'/about',
      sub: []
    },
    { name:'Products',
      link:'/products',
      sub:[
        {name:"Pickels",link:"pickels"},
        {name:"Podi's",link:"powders"},
        {name:"Sweets",link:"sweets"}
      ]
    },
    { name:'Contact',
      link:'/contact',
      sub: []
    },
    { name:'Table',
      link:'/table',
      sub: []
    },
    { name:'Login',
      link:'/login',
      sub: []
    },
    { name:'Register',
      link:'/register',
      sub: []
    }
  ];
 
}
