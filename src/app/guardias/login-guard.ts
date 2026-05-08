import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { AuthService } from '../servicios/auth.service';

export const loginGuard: CanActivateFn = () => {

  const auth = inject(AuthService);

  return auth.estaLogueado();

};