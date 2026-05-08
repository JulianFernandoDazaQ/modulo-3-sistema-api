import Dexie from 'dexie';

export class DB extends Dexie {

  items: any;

  constructor() {

    super('miDB');

    this.version(1).stores({

      items: '++id,nombre'

    });

    this.items = this.table('items');

  }

}