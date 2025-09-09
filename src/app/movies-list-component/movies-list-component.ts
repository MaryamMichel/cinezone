import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Movie } from '../../model/movie.interface';
import { MoviesService } from '../../common/movies-service';

@Component({
  selector: 'app-movies-list-component',
  imports: [ RouterLink],
  templateUrl: './movies-list-component.html',
  styleUrl: './movies-list-component.css'
})
export class MoviesListComponent {
  movies!: Movie[];
  errorMessage = '';

  constructor(private moviesService: MoviesService ) {}

  ngOnInit(): void {
    this.moviesService.getMovies().subscribe({
      next: (data) =>(this.movies = data),
      error: (err) => {
        this.errorMessage = "try later";
        console.error('Try later', err)
        alert('Errore');
      }
    })
  }
}
