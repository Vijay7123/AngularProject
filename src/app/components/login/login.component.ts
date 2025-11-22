import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  passwordFieldType: string = 'password'; // default hidden
  public submit: boolean = false;

  public loginData = new FormGroup({
    email: new FormControl('', Validators.required),
    password: new FormControl('', Validators.required)
  });

  togglePasswordVisibility() {
    this.passwordFieldType =
      this.passwordFieldType === 'password' ? 'text' : 'password';
  }

  get form() {
    return this.loginData.controls;
  }

  loginForm() {
    this.submit = true;
    if (this.loginData.valid) {
      console.log('Login data:', this.loginData.value);
      // perform login logic here
    }
  }


}
