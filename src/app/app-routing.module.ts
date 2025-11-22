import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AboutComponent } from './components/about/about.component';
import { ProductsComponent } from './components/products/products.component';
import { RegisterComponent } from './components/register/register.component';
import { LoginComponent } from './components/login/login.component';
import { ContactComponent } from './components/contact/contact.component';
import { PagenotfoundComponent } from './components/pagenotfound/pagenotfound.component';
import { TableComponent } from './components/table/table.component';
import { PickelsComponent } from './components/products/pickels/pickels.component';
import { PowdersComponent } from './components/products/powders/powders.component';
import { SweetsComponent } from './components/products/sweets/sweets.component';


const routes: Routes = [
  {
    path:"",
    redirectTo: '/home',
    pathMatch: 'full'
  },
  {
    path:'home',
    component: HomeComponent
  },
  {
    path:"about",
    component:AboutComponent
  },  
  {
    path:"products",
    component:ProductsComponent,
    children:[
      { 
        path:"",
        redirectTo:"pickels",
        pathMatch:"full" 
      },
      {
        path:"pickels",
        component:PickelsComponent
      },
      {
        path:"powders",
        component:PowdersComponent
      },
      {
        path:"sweets",
        component:SweetsComponent
      }
    ]
  },
  {
    path:"register",
    component:RegisterComponent
  },
  {
    path:"login",
    component:LoginComponent
  },
  {
    path:"contact",
    component:ContactComponent
  },
  {
    path:"table",
    component:TableComponent
  },
  {
    path: '**',
    component: PagenotfoundComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
