export interface TransactionResponse {
  data: Transaction[];
  total: number;
  skip: number;
  limit: number;
}

export interface Transaction {
  id: string;
  msisdn: string;
  trx_id: string;
  trx_date: string;
  item: string;
  voucher_code: string;
  status: number;
}
