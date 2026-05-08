import { Routes } from '@angular/router';
import { InicioComponent } from './inicio/inicio';
import { Privado } from './privado/privado';
import { loginGuard } from './guardias/login-guard';

export const routes: Routes = [

  {
    path: '',
    component: InicioComponent
  },

  {
    path: 'privado',
    component: Privado,
    canActivate: [loginGuard]
  }

];