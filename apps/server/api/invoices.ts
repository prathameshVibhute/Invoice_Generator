import type { Invoice } from '@invoice-generator/types';

import { defineHandler } from '../http';

export const listInvoices = defineHandler<void, Invoice[]>(async (_input, context) => {
  void context;
  return [];
});
