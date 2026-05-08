import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  logueado = true;

  estaLogueado() {

    return this.logueado;

  }

}