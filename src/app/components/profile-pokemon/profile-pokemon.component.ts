import { Component, inject } from '@angular/core';
import { PokeService } from '../../wrapper/services/poke.service';

import { IconFieldModule } from 'primeng/iconfield'
import { InputIconModule  } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-profile-pokemon',
  imports: [InputTextModule, IconFieldModule, InputIconModule],
  templateUrl: './profile-pokemon.component.html',
  styleUrl: './profile-pokemon.component.css'
})
export class ProfilePokemonComponent {
    private readonly pokeService: PokeService = inject(PokeService);

    
}
