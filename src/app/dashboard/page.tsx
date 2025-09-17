import { Download } from "lucide-react";
import { AddTransactionSheet } from "@/components/add-transaction-sheet";
import { TransactionsDataTable } from "@/components/transactions-data-table";
import { columns } from "@/components/transactions-table-columns";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { TransactionResponse } from "@/types/TransactionResponse";

interface DashboardPageProps {
  searchParams: Promise<{
    skip?: string;
    limit?: string;
  }>;
}

export default async function DashboardPage({
  searchParams,
}: DashboardPageProps) {
  const params = await searchParams;
  const skip = params.skip ? parseInt(params.skip) : 0;
  const limit = params.limit ? parseInt(params.limit) : 10;

  const url = new URL("http://localhost:5000/api/v1/transaction");
  url.searchParams.set("skip", skip.toString());
  url.searchParams.set("limit", limit.toString());

  const transactionsData = await fetch(url.toString());
  const transactions = (await transactionsData.json()) as TransactionResponse;
  return (
    <div className="max-w-[1200px] mx-auto">
      <header className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-semibold">Welcome, Bejo</h1>
          <p className="text-xs text-muted-foreground mt-1">
            Mon, 30 June 2025
          </p>
        </div>

        <div className="flex items-center gap-2">
          <AddTransactionSheet />
          <Button size="sm" variant="outline">
            <Download className="h-4 w-4 mr-2" /> Exports
          </Button>
        </div>
      </header>

      <Card className="p-6">
        <TransactionsDataTable
          columns={columns}
          data={transactions.data}
          pagination={{
            skip: transactions.skip,
            limit: transactions.limit,
            total: transactions.total,
          }}
        />
      </Card>
    </div>
  );
}
