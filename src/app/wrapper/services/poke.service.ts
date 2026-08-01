import { inject, Injectable } from '@angular/core';

import { environment } from '../../../environments/environment';
import { catchError, map, Observable, tap, throwError } from 'rxjs';
import { PokemonGenerationResponse, PokemonGeneration } from '../interfaces/pokemon.interface';
import { HttpClient } from '@angular/common/http';
import { NotificationService } from './notification.service';

@Injectable({
  providedIn: 'root'
})
export class PokeService {

  private readonly apiUrl: String = `${environment.urlBase}/${environment.apiVersion}`;
  private readonly http: HttpClient = inject(HttpClient);
  private readonly notiService: NotificationService = inject(NotificationService);

  constructor() {
    console.log("api-url: ", this.apiUrl);
  }


  getListPokemonGeneration(): Observable<PokemonGeneration> {
    return this.http.get<PokemonGenerationResponse>(this.apiUrl + '/generation/1').pipe(
      tap((response: PokemonGenerationResponse) => {
          console.log("RESPONSE: ", response);
      }),
      map( (response: PokemonGenerationResponse): PokemonGeneration => {
          return {
            name_region: response.main_region.name,
            generation: response.name,

            pokemon_species: response.pokemon_species.map(pokemon => ({
              id: parseInt(pokemon.url.split('/').filter(Boolean).at(-1)!),
              name: pokemon.name,
              pokemon_img: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/${pokemon.url.split('/').filter(Boolean).at(-1)}.png`
            })),

            types: response.types.map(type => ({
              name: type.name
            }))
          };
        }
      ),
      catchError( (err) => {
            this.notiService.toastError(!err.error.details ? "Hubo un error inesperado, intentelo nuevamente mas tarde!" : err.error.details );
            return throwError(() => err);
      })
    );
  }

}
