import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import {NgIf,NgFor,NgClass,NgStyle} from '@angular/common';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { HomeComponent } from './components/home/home.component';
import { AboutComponent } from './components/about/about.component';
import { ProductsComponent } from './components/products/products.component';
import { RegisterComponent } from './components/register/register.component';
import { LoginComponent } from './components/login/login.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';
import { PagenotfoundComponent } from './components/pagenotfound/pagenotfound.component';
import { AdminComponent } from './components/admin/admin.component';
import { TableComponent } from './components/table/table.component';
import { PickelsComponent } from './components/products/pickels/pickels.component';
import { PowdersComponent } from './components/products/powders/powders.component';
import { SweetsComponent } from './components/products/sweets/sweets.component';
import { FormsModule,ReactiveFormsModule,NgForm,FormBuilder } from '@angular/forms';


@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    HomeComponent,
    AboutComponent,
    ProductsComponent,
    RegisterComponent,
    LoginComponent,
    ContactComponent,
    FooterComponent,
    PagenotfoundComponent,
    AdminComponent,
    TableComponent,
    PickelsComponent,
    PowdersComponent,
    SweetsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
