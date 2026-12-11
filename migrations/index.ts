import * as migration_20260611_132614 from './20260611_132614';
import * as migration_20260618_add_missing_columns from './20260618_add_missing_columns';
import * as migration_20261211_115548_add_reset_password_requested_at from './20261211_115548_add_reset_password_requested_at';

export const migrations = [
  {
    up: migration_20260611_132614.up,
    down: migration_20260611_132614.down,
    name: '20260611_132614',
  },
  {
    up: migration_20260618_add_missing_columns.up,
    down: migration_20260618_add_missing_columns.down,
    name: '20260618_add_missing_columns',
  },
  {
    up: migration_20261211_115548_add_reset_password_requested_at.up,
    down: migration_20261211_115548_add_reset_password_requested_at.down,
    name: '20261211_115548_add_reset_password_requested_at',
  },
];
