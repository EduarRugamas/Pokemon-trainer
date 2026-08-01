import { CanActivateFn, Route } from '@angular/router';

import { inject } from '@angular/core';
import { Router } from '@angular/router';

import { LocalstorageService } from '../../services/localstorage.service';
import { NotificationService } from '../../services/notification.service';

export const authGuard: CanActivateFn = (route, state) => {

  const router: Router = inject(Router);
  const localService: LocalstorageService = inject(LocalstorageService);
  const notiService: NotificationService = inject(NotificationService);

  const existePerfil = localService.existe('ProfileTrainer');
  const estaEnRegistro = state.url.startsWith('/register/trainer');

  if (existePerfil) {
    console.log('Perfil existente');

    if (estaEnRegistro) {
      return router.createUrlTree(['/poke-home']);
    }

    return true;
  }

  console.log('Perfil no registrado');

  if (estaEnRegistro) {
    return true;
  }

  notiService.toastWarning(
    'No te encuentras registrado como entrenador Pokémon'
  );

  return router.createUrlTree(['/register/trainer']);
};
