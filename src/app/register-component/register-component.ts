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
    email: ""
  }
    
  password: string = "";

  confirmpassword: string = "";

  loginSuccess = false;

  deBug(){
     console.log(this.user, this.password, this.confirmpassword)
  }

  signUp(): void {
    if (this.password !== this.confirmpassword) {
      this.toastr.error("Les mots de passe ne correspondent pas");
      return;
    }

    console.log("VALUES TO SEND:", this.user.name, this.user.email, this.password);

    this.authService.register( this.user.name, this.user.email, this.password ).subscribe({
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
