import type { Client } from '@invoice-generator/types';

import { defineHandler } from '../http';

export const listClients = defineHandler<void, Client[]>(async (_input, context) => {
  void context;
  return [];
});
