import { Component } from '@angular/core';
import { MoviesService } from '../../common/movies-service';
import { ActivatedRoute, ParamMap, Router, RouterLink } from '@angular/router';
import { Movie } from '../../model/movie.interface';
import { identifierName } from '@angular/compiler';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-movie-detail-component',
  imports: [ RouterLink ],
  templateUrl: './movie-detail-component.html',
  styleUrl: './movie-detail-component.css'
})
export class MovieDetailComponent {

  constructor(
    private moviesService: MoviesService,
    private activatedRoute: ActivatedRoute,
    private toastr: ToastrService,
    private router: Router,
  ) {}

  movie: Movie | null = null;
  loading = false;

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((params: ParamMap) => {
      const id = Number(params.get('id'));
       if (!id) {
         alert('Identifiant invalide.')
         this.movie = null
         return
       }
       this.fetchMovie(id);
    })
  }

  private fetchMovie(id: number): void{
    this.loading = true;
    this.movie = null;
    this.moviesService.getMovie(id).subscribe({
      next: (m) => {
        this.movie = m;
        this.loading = false;
      },
      error: () => {
        alert('Impossible de charger le film.');
        this.loading = false;
      }
    })
  }

  deleteMovie(id: number){
    if (!this.movie || !this.movie.id) {
      this.toastr.error(`Erreur, Le film n'a pas été supprimé 1`);
      return;
    } 
    if (confirm("Êtes-vous sûr de vouloir supprimer ?")) {
      this.moviesService.deleteMovie(id).subscribe({
      next: () => {
        this.toastr.success('Filme a ete supprimer');
        this.router.navigate(['/movies']);
      },
      error: () => {
        this.toastr.error(`Erreur, Le film n'a pas été supprimé 2`)
      }
    })
    } 
  }
}
