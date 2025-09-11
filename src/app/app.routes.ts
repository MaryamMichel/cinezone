import { Routes } from '@angular/router';
import { HomeComponent } from './home-component/home-component';
import { MoviesListComponent } from './movies-list-component/movies-list-component';
import { MovieDetailComponent } from './movie-detail-component/movie-detail-component';
import { MovieFormComponent } from './movie-form-component/movie-form-component';
import { RegisterComponent } from './register-component/register-component';
import { LoginComponent } from './login-component/login-component';
import { ProfileComponent } from './profile-component/profile-component';



export const routes: Routes = [
    {
        path:'', component: HomeComponent
    },
    {
        path:'movies', component: MoviesListComponent
    },
    { 
        path: 'movies/new', component: MovieFormComponent 
    },
    { 
        path: 'movies/:id', component: MovieDetailComponent 
    },
    { 
        path: 'movies/:id/edit', component:  MovieFormComponent 
    },
    { 
        path: 'signup', component:  RegisterComponent
    },
    { 
        path: 'login', component:  LoginComponent
    },
    { 
        path: 'profile', component:  ProfileComponent
    },
];
