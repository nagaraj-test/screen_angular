import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';
  constructor(private api: ApiService, private router: Router) {}
  async login() {
    this.error='';
    try {
      const res:any = await this.api.login(this.email, this.password).toPromise();
      localStorage.setItem('token', res.token);
      this.router.navigate(['/share']);
    } catch (e:any) {
      this.error = e?.error?.message || 'Login failed';
    }
  }
}

