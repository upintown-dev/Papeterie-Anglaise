import * as migration_20260219_221902_remove_stock_fields from './20260219_221902_remove_stock_fields';

export const migrations = [
  {
    up: migration_20260219_221902_remove_stock_fields.up,
    down: migration_20260219_221902_remove_stock_fields.down,
    name: '20260219_221902_remove_stock_fields',
  },
];
