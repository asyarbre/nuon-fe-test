import { Download, Filter, Percent, Ticket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { TransactionResponse } from "@/types/TransactionResponse";

export default async function DashboardPage() {
  const transactionsData = await fetch("http://localhost:5000/api/v1/transaction");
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
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" /> Filters
          </Button>
          <Button size="sm">
            <Download className="h-4 w-4 mr-2" /> Exports
          </Button>
        </div>
      </header>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-muted-foreground">
              <tr className="text-left">
                <th className="px-6 py-3 font-medium">MSISDN</th>
                <th className="px-6 py-3 font-medium">Date</th>
                <th className="px-6 py-3 font-medium">TrxID</th>
                <th className="px-6 py-3 font-medium">Item Name</th>
                <th className="px-6 py-3 font-medium">Code Voucher</th>
                <th className="px-6 py-3 font-medium">Trx_Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.data.map((row, idx) => (
                <tr
                  key={row.id}
                  className={cn(
                    "border-b last:border-b-0",
                    idx % 2 === 1 && "bg-muted/20",
                  )}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-md bg-primary/10 text-primary grid place-items-center text-[10px] font-semibold">
                        <Percent size={16} />
                      </div>
                      <div>
                        <div className="font-medium">{row.msisdn}</div>
                        <div className="text-[11px] text-muted-foreground -mt-0.5">
                          Payment
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div>{row.trx_date}</div>
                      
                    </div>
                  </td>
                  <td className="px-6 py-4">{row.trx_id}</td>
                  <td className="px-6 py-4">{row.item}</td>
                  <td className="px-6 py-4">{row.voucher_code}</td>
                  <td className="px-6 py-4">
                    <span
                      className={cn(
                        "inline-flex rounded-full px-2.5 py-1 text-xs font-medium",
                        row.status === 1
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
                          : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
                      )}
                    >
                      {row.status === 1 ? "Success" : "Failed"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
