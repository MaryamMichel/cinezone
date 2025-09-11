import { Component } from '@angular/core';
import { AuthService } from '../../common/auth-service';
import { User } from '../../model/user.interface';
import { ToastrService } from 'ngx-toastr';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login-component',
  imports: [ FormsModule, RouterLink ],
  templateUrl: './login-component.html',
  styleUrl: './login-component.css'
})
export class LoginComponent {

  constructor( private authService: AuthService, private toastr: ToastrService, private router: Router ){}

  password: string = "";

  user: User = {
    name: "",
    email: "",
  }

  confirmpassword: string = "";

  login(){
    if (this.password !== this.confirmpassword) {
      this.toastr.error("Les mots de passe ne correspondent pas");
      return;
    }
    
    this.authService.login( this.user.email, this.password ).subscribe({
      next: () => {
        this.router.navigate(['']);
      },
      error: () => {
        this.toastr.error('Connexion KO!');
      }
    })
  }

}
