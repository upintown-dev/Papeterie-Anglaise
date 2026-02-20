import * as migration_20260219_221902_remove_stock_fields from './20260219_221902_remove_stock_fields';
import * as migration_20260219_222916_fix_db_sync from './20260219_222916_fix_db_sync';

export const migrations = [
  {
    up: migration_20260219_221902_remove_stock_fields.up,
    down: migration_20260219_221902_remove_stock_fields.down,
    name: '20260219_221902_remove_stock_fields',
  },
  {
    up: migration_20260219_222916_fix_db_sync.up,
    down: migration_20260219_222916_fix_db_sync.down,
    name: '20260219_222916_fix_db_sync',
  },
];
