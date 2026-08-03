import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { IconFieldModule } from 'primeng/iconfield'
import { InputIconModule  } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';

import { ScrollingModule } from '@angular/cdk/scrolling';

import { PokemonStoreService } from '../../wrapper/store/pokemon-store.service';
import { CardPokemonComponent } from '../card-pokemon/card-pokemon.component';
import { LocalstorageService } from '../../wrapper/services/localstorage.service';
import { TrainerProfile } from '../../wrapper/interfaces/profile-trainer.interface';


@Component({
  selector: 'app-profile-pokemon',
  imports: [CardPokemonComponent, InputTextModule, IconFieldModule, ButtonModule, InputIconModule, ScrollingModule],
  templateUrl: './profile-pokemon.component.html',
  styleUrl: './profile-pokemon.component.css'
})
export class ProfilePokemonComponent implements OnInit{
    
  readonly pokeStore: PokemonStoreService = inject(PokemonStoreService);
  private readonly localService: LocalstorageService = inject(LocalstorageService);
  private readonly router: Router = inject(Router);

  ngOnInit(): void {
    this.pokeStore.loadPokemons();
  }

  onFiltro(event: Event): void {
    const texto = (event.target as HTMLInputElement).value;
    this.pokeStore.updateFiltro(texto);
  }

  guardarTeamPokemons(): void {

    const team = this.pokeStore.getSelectedPokemon();

    if(team.length !== 3){
      console.warn('Debe seleccionar 3 Pokémon');
      return;
    }

    this.localService.actualizar<TrainerProfile>(
      'ProfileTrainer',
      {
        pokemonTeam: team
      }
    );

    console.log('Equipo guardado:', team);

    this.router.navigate(['poke-home']);


  }



    
}
