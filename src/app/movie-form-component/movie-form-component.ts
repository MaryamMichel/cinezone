import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MoviesService } from '../../common/movies-service';
import { Movie } from '../../model/movie.interface';
import { ActivatedRoute, ParamMap, Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-movie-form-component',
  imports: [FormsModule, RouterLink],
  templateUrl: './movie-form-component.html',
  styleUrl: './movie-form-component.css'
})
export class MovieFormComponent {
  constructor(
    private movieService: MoviesService,
    private routeur: Router,
    private toastr: ToastrService,
    private activatedRout: ActivatedRoute
  ) { }
  movie: Movie = {
    title: "",
    director: "",
    rating: 0,
    release_year: 0,
    category_id: 0
  }
  isEditing: Boolean = false;

  ngOnInit(): void {
    this.activatedRout.paramMap.subscribe((params: ParamMap) => {
      const id = Number(params.get('id'))
      if (id) {
        this.isEditing = true;
        this.movieService.getMovie(id).subscribe({
          next: (m) => {
            this.movie = m;
          },
          error: () => {
            this.toastr.error('film impossible a recuperer !')
            this.routeur.navigate(['/movies'])
          }
        })
      }
    })
  }

  onSubmit(): void {
    if (this.movie.id) {
      this.updateMovie();
    } else {
      this.createMovie();
    }
  }

  createMovie() {
    this.movieService.createMovie(this.movie).subscribe({
      next: () => {
        // alert('Le film a ete cree');
        this.toastr.success('Film bien ajouté !');
        this.routeur.navigate(['/movies']);
      },
      error: () => {
        this.toastr.error("Erreur durant la modification de film");
        // alert("Erreur durant la modification de film")
        this.routeur.navigate(['/movies']);
      }
    })
  }

  updateMovie() {
    this.movieService.updateMovie(this.movie.id!, this.movie).subscribe({
      next: () => {
        this.toastr.success('Film bien modifié !');
        this.routeur.navigate(['/movies',this.movie.id! ]);
        // alert('Film bien modifié !')
      },
      error: () => {
        this.toastr.error("Erreur durant la modification de film");
        // alert("Erreur durant la modification de film")
        this.routeur.navigate(['/movies',this.movie.id!]);
      }
    })
  }
}
