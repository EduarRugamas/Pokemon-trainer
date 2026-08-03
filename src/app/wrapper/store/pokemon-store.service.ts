import { computed, inject, Injectable, signal } from '@angular/core';
import { PokeService } from '../services/poke.service';
import { Pokemon, PokemonGeneration } from '../interfaces/pokemon.interface';

@Injectable({
  providedIn: 'root'
})
export class PokemonStoreService {

  private readonly pokeService: PokeService = inject(PokeService);

  readonly loading = signal(false);
  readonly pokemons = signal<Pokemon[]>([]);
  readonly pokemonsSeleccionados = signal<Pokemon[] | []>([]);
  readonly filtro = signal('');
  readonly error = signal<string | null>(null);

  readonly pokemonFiltrados = computed(() => {

    const texto = this.filtro().trim().toLowerCase();

    if (!texto) {
      return this.pokemons();
    }

    return this.pokemons().filter(pokemon =>
        pokemon.name.toLowerCase().includes(texto) ||
        pokemon.id.toString().startsWith(texto)
    );

  });

  updateFiltro(texto: string): void {
    this.filtro.set(texto);
  }

  readonly pokemonGrid = computed(() => {

    const columnas = 3;
    const pokemons = [...this.pokemonFiltrados()].sort((a, b) => a.id - b.id);

    const filas: Pokemon[][] = [];

    for (let i = 0; i < pokemons.length; i += columnas) {
        filas.push(pokemons.slice(i, i + columnas));
    }

    console.log(filas);

    return filas;
  });

  readonly cantidadSeleccionados = computed(() => this.pokemonsSeleccionados().length);
  readonly puedeContinuar = computed( () => this.cantidadSeleccionados() === 3);

  constructor() { }

  loadPokemons(): void {
      this.loading.set(true);
      this.error.set(null);

      this.pokeService.getListPokemonGeneration().subscribe({
        next: (response: PokemonGeneration) => {
            this.pokemons.set(response.pokemon_species);
            this.loading.set(false);
        },
        error: () => {
            this.error.set("No se pudo cargar los pokémon, intentelo mas tarde.");
            this.loading.set(false);
        },
      })
  }

  isSelected(id: number): boolean {
    return this.pokemonsSeleccionados()
      .some(pokemon => pokemon.id === id);
  }

  togglePokemon(pokemon: Pokemon): void {

    const seleccionados = this.pokemonsSeleccionados();

    const index = seleccionados.findIndex(
      item => item.id === pokemon.id
    );

    if (index !== -1) {

      this.pokemonsSeleccionados.set(
        seleccionados.filter(item => item.id !== pokemon.id)
      );

      return;
    }

    if (seleccionados.length >= 3) {
      return;
    }

    this.pokemonsSeleccionados.set([
      ...seleccionados,
      pokemon
    ]);

  }

   getSelectedPokemon(): Pokemon[] {
    return this.pokemonsSeleccionados();

  }



  clearSelection(): void {
    this.pokemonsSeleccionados.set([]);

  }

}
