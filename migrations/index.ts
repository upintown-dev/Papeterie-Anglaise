import * as migration_20260219_221902_remove_stock_fields from './20260219_221902_remove_stock_fields';
import * as migration_20260304_000445_initial_schema from './20260304_000445_initial_schema';
import * as migration_20260304_001358_initial_schema from './20260304_001358_initial_schema';

export const migrations = [
  {
    up: migration_20260219_221902_remove_stock_fields.up,
    down: migration_20260219_221902_remove_stock_fields.down,
    name: '20260219_221902_remove_stock_fields',
  },
  {
    up: migration_20260304_000445_initial_schema.up,
    down: migration_20260304_000445_initial_schema.down,
    name: '20260304_000445_initial_schema',
  },
  {
    up: migration_20260304_001358_initial_schema.up,
    down: migration_20260304_001358_initial_schema.down,
    name: '20260304_001358_initial_schema'
  },
];
