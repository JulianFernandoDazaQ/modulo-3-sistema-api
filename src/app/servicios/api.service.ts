import { inject, Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { API } from '../core/token';

import { Store } from '@ngrx/store';

import { agregar } from '../estado/acciones';

import { DB } from '../db/db';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  http = inject(HttpClient);

  store = inject(Store);

  url = inject(API);

  db = new DB();

  get() {

    return this.http.get(
      this.url + '/items'
    );

  }

  add(item: any) {

    this.http.post(

      this.url + '/items',
      item

    ).subscribe(() => {

      this.store.dispatch(
        agregar({ item })
      );

      this.db.items.add(item);

    });

  }

}