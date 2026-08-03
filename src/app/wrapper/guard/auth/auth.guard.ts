import { CanActivateFn, Route } from '@angular/router';

import { inject } from '@angular/core';
import { Router } from '@angular/router';

import { LocalstorageService } from '../../services/localstorage.service';
import { NotificationService } from '../../services/notification.service';
import { TrainerProfile } from '../../interfaces/profile-trainer.interface';

export const authGuard: CanActivateFn = (route, state) => {

  const router: Router = inject(Router);
  const localService: LocalstorageService = inject(LocalstorageService);
  const notiService: NotificationService = inject(NotificationService);

  const existePerfil = localService.existe('ProfileTrainer');
  const estaEnRegistro = state.url.startsWith('/register/trainer');

  const profile = localService.obtener<TrainerProfile>('ProfileTrainer');

  const currentUrl = state.url;

  // No existe perfil
  if (!profile) {

    if (currentUrl === '/register/trainer') {
      return true;
    }

    return router.createUrlTree([
      '/register/trainer'
    ]);

  }

  const hasTeam = profile.pokemonTeam?.length === 3;

  switch (currentUrl) {

    case '/register/trainer':

      return router.createUrlTree([
        hasTeam
          ? '/poke-home'
          : '/register/pokemon'
      ]);


    case '/register/pokemon':

      if (hasTeam) {

        return router.createUrlTree([
          '/poke-home'
        ]);

      }

      return true;


    case '/poke-home':

      if (!hasTeam) {

        return router.createUrlTree([
          '/register/pokemon'
        ]);

      }

      return true;


    default:
      return true;

  }
};
