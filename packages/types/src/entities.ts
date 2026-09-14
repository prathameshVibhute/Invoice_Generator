export type User = {
  id: string;
  name: string;
  email: string;
  password_hash: string | null;
  google_id: string | null;
  created_at: Date;
};

export type OrgMemberRole = 'owner' | 'admin' | 'member';

export type OrgMember = {
  id: string;
  user_id: string;
  org_id: string;
  role: OrgMemberRole;
  created_at: Date;
};

export type Organization = {
  id: string;
  name: string;
  address: string;
  state: string;
  country: string;
  gst_no: string | null;
  logo_url: string | null;
  signature_url: string | null;
  contact_details: string;
  invoice_number_prefix: string;
  invoice_number_current_seq: number;
  bank_details: Record<string, string>;
  created_at: Date;
};

export type Client = {
  id: string;
  org_id: string;
  name: string;
  gst_no: string | null;
  address: string;
  state: string;
  country: string;
  contact_details: string;
  email: string;
  is_deleted: boolean;
  created_at: Date;
};

export type InvoiceStatus = 'draft' | 'active' | 'partially_paid' | 'paid';
export type GstSplitType = 'none' | 'cgst_sgst' | 'igst';

export type Invoice = {
  id: string;
  org_id: string;
  client_id: string;
  invoice_number: string;
  status: InvoiceStatus;
  is_gst_invoice: boolean;
  gst_split_type: GstSplitType;
  amount_paid: number;
  subtotal: number;
  total: number;
  signature_url: string | null;
  is_deleted: boolean;
  created_at: Date;
  updated_at: Date;
};

export type InvoiceItem = {
  id: string;
  invoice_id: string;
  item_name: string;
  hsn_sac_code: string;
  quantity: number;
  gst_percentage: number | null;
  rate: number;
  total: number;
};
