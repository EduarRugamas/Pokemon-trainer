import { Component, computed, input, output } from '@angular/core';
import { Pokemon } from '../../wrapper/interfaces/pokemon.interface';

@Component({
  selector: 'app-card-pokemon',
  imports: [],
  templateUrl: './card-pokemon.component.html',
  styleUrl: './card-pokemon.component.css'
})
export class CardPokemonComponent {

  readonly pokemon = input.required<Pokemon>();

  readonly selected = input(false);

  readonly pokemonSelected = output<Pokemon>();

  readonly pokemonNumber = computed(() =>
    `#${this.pokemon().id.toString().padStart(3, '0')}`
  );

  seleccionar(): void {
    this.pokemonSelected.emit(this.pokemon());
  }

}
