import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../common/auth-service';
import { ToastrService } from 'ngx-toastr';
import { User } from '../../model/user.interface';

@Component({
  selector: 'app-navbar-component',
  imports: [ RouterLink],
  templateUrl: './navbar-component.html',
  styleUrl: './navbar-component.css'
})
export class NavbarComponent {
  constructor( public authService: AuthService, private router: Router, private toastr: ToastrService){}

  user!: User;

  logout(event: Event): void {
    // bloque le changement de page du lien
    event.preventDefault();
    console.log('navbar.ts');
    this.authService.logout().subscribe({
      next: () => this.router.navigate(['']),
      error: () => this.toastr.error('Erreur durant la deconnexion'),
    })
  }
}
