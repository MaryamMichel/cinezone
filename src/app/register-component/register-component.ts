import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../common/auth-service';
import { User } from '../../model/user.interface';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-register-component',
  imports: [ FormsModule, RouterLink ],
  templateUrl: './register-component.html',
  styleUrl: './register-component.css'
})
export class RegisterComponent {
  constructor( private authService: AuthService, private toastr: ToastrService, private router: Router ){}

  user: User = {
    name: "",
    email: "",
    password: ""
  }
  confirmpassword: string = "";
  loginSuccess = false;
 
  signUp(): void {
    if (this.user.password !== this.confirmpassword) {
      this.toastr.error("Les mots de passe ne correspondent pas");
      return;
    }

    this.authService.register(this.user).subscribe({
      next: () => {
        this.loginSuccess = true;
        this.toastr.success("Vous êtes inscrit ! Vous pouvez maintenant vous connecter.");
        // this.router.navigate(['']);
      },
      error: () => {
        this.toastr.error(`Erreur durant l'inscription`);
        this.router.navigate(['']);
      }
    })
  }
}
