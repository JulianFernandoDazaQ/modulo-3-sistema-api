import { createReducer, on } from '@ngrx/store';

import { agregar } from './acciones';

export const inicial: any[] = [];

export const reductor = createReducer(

  inicial,

  on(agregar, (estado, { item }) => [

    ...estado,
    item

  ])

);