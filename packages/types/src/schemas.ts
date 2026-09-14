import { z } from 'zod';

export const userSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
  password_hash: z.string().nullable(),
  google_id: z.string().nullable(),
  created_at: z.date()
});

export const orgMemberSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  org_id: z.string(),
  role: z.enum(['owner', 'admin', 'member']),
  created_at: z.date()
});

export const organizationSchema = z.object({
  id: z.string(),
  name: z.string(),
  address: z.string(),
  state: z.string(),
  country: z.string(),
  gst_no: z.string().nullable(),
  logo_url: z.string().nullable(),
  signature_url: z.string().nullable(),
  contact_details: z.string(),
  invoice_number_prefix: z.string(),
  invoice_number_current_seq: z.number(),
  bank_details: z.record(z.string()),
  created_at: z.date()
});

export const clientSchema = z.object({
  id: z.string(),
  org_id: z.string(),
  name: z.string(),
  gst_no: z.string().nullable(),
  address: z.string(),
  state: z.string(),
  country: z.string(),
  contact_details: z.string(),
  email: z.string().email(),
  is_deleted: z.boolean(),
  created_at: z.date()
});

export const invoiceSchema = z.object({
  id: z.string(),
  org_id: z.string(),
  client_id: z.string(),
  invoice_number: z.string(),
  status: z.enum(['draft', 'active', 'partially_paid', 'paid']),
  is_gst_invoice: z.boolean(),
  gst_split_type: z.enum(['none', 'cgst_sgst', 'igst']),
  amount_paid: z.number().default(0),
  subtotal: z.number(),
  total: z.number(),
  signature_url: z.string().nullable(),
  is_deleted: z.boolean(),
  created_at: z.date(),
  updated_at: z.date()
});

export const invoiceItemSchema = z.object({
  id: z.string(),
  invoice_id: z.string(),
  item_name: z.string(),
  hsn_sac_code: z.string(),
  quantity: z.number(),
  gst_percentage: z.number().nullable(),
  rate: z.number(),
  total: z.number()
});
