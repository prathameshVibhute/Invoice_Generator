import type { Organization } from '@invoice-generator/types';

export function invoiceNumber(org: Organization, nextSequence: number) {
  return `${org.invoice_number_prefix}${nextSequence}`;
}
