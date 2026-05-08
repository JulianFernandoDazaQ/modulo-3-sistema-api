import { Component, inject } from '@angular/core';

import { CommonModule } from '@angular/common';

import { Store } from '@ngrx/store';

import { Observable } from 'rxjs';

import { ApiService } from '../servicios/api.service';

@Component({
  selector: 'app-inicio',
  standalone: true,
  templateUrl: './inicio.html',
  imports: [CommonModule]
})
export class InicioComponent {

  api = inject(ApiService);

  store = inject(Store);

  items$: Observable<any> =
    this.store.select('items');

  agregar() {

    this.api.add({

      nombre: 'Item nuevo'

    });

  }

}