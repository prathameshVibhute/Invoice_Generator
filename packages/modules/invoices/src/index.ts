import type { Invoice } from '@invoice-generator/types';

export function defaultInvoice(orgId: string, clientId: string): Pick<Invoice, 'org_id' | 'client_id' | 'status' | 'amount_paid' | 'is_deleted'> {
  return { org_id: orgId, client_id: clientId, status: 'draft', amount_paid: 0, is_deleted: false };
}
