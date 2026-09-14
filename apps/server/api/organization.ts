import type { Organization } from '@invoice-generator/types';

import { defineHandler } from '../http';

export const getOrganization = defineHandler<void, Organization | null>(async (_input, context) => {
  void context;
  return null;
});
