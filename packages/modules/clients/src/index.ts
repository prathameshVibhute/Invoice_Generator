import type { Client } from '@invoice-generator/types';

export function activeClient(client: Client) {
  return !client.is_deleted;
}
