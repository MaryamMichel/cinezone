import { Component } from '@angular/core';
import { AuthService } from '../../common/auth-service';
import { User } from '../../model/user.interface';

@Component({
  selector: 'app-profile-component',
  imports: [],
  templateUrl: './profile-component.html',
  styleUrl: './profile-component.css'
})
export class ProfileComponent {

  user!: User;

  constructor( private authService: AuthService ) {}

  ngOnInit(){
    this.authService.profile().subscribe({
      next: (profileUser) => {
        this.user = profileUser;
      },
      error: () => {
        alert('Veuillez vous connecter.');
      },
    })
  }
}
