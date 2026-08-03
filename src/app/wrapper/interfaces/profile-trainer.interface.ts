import { suggestion } from './item.sugeretions';
import { Pokemon } from './pokemon.interface';

export interface TrainerProfile {
  nombre: string | null;
  pasatiempo: suggestion | null;
  fechaCumple: string;
  esMayorEdad: boolean;
  numeroCarnet: string | null;
  numeroDui: string | null;
  fotoPerfil: string | null;
  pokemonTeam?: Pokemon[];
}