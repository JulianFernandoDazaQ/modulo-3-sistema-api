import { createAction, props } from '@ngrx/store';

export const agregar = createAction(
  '[Items] Agregar',
  props<{ item: any }>()
);