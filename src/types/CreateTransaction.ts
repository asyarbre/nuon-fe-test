export interface CreateTransactionPayload {
  msisdn: string;
  trx_id: string;
  trx_date: string;
  item: string;
  voucher_code: string;
  status: number;
}

export interface CreateTransactionFormData {
  msisdn: string;
  trx_id: string;
  trx_date: string;
  item: string;
  voucher_code: string;
  status: 'success' | 'failed';
}
