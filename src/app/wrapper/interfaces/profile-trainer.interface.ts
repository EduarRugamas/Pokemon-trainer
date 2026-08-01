import { suggestion } from './item.sugeretions';

export interface TrainerProfile {
  nombre: string | null;
  pasatiempo: suggestion | null;
  fechaCumple: string;
  esMayorEdad: boolean;
  numeroCarnet: string | null;
  numeroDui: string | null;
}