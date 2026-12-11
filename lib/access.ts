import type { Access, Condition } from 'payload';

export const isStaff: Access = ({ req: { user } }) =>
  ['admin', 'client'].includes(user?.role || '');

export const isAdmin: Access = ({ req: { user } }) => user?.role === 'admin';

/** Hides technical fields from the shop owner; they are filled automatically. */
export const adminOnlyField: Condition = (_data, _siblingData, { user }) =>
  user?.role === 'admin';
