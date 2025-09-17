import { Download } from "lucide-react";
import { TransactionsDataTable } from "@/components/transactions-data-table";
import { columns } from "@/components/transactions-table-columns";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { TransactionResponse } from "@/types/TransactionResponse";

export default async function DashboardPage() {
  const transactionsData = await fetch(
    "http://localhost:5000/api/v1/transaction",
  );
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
          <Button size="sm">
            <Download className="h-4 w-4 mr-2" /> Exports
          </Button>
        </div>
      </header>

      <Card className="p-6">
        <TransactionsDataTable columns={columns} data={transactions.data} />
      </Card>
    </div>
  );
}
