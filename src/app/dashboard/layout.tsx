import { Activity, LogOut, Ticket, TimerReset } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="grid grid-cols-[260px_1fr] gap-0 min-h-screen">
        {/* Sidebar */}
        <aside className="border-r bg-muted/30 flex flex-col">
          <div className="px-6 py-5 border-b">
            <Link href="/" className="inline-flex items-center gap-2">
              <Image src="/nuon.png" alt="Nuon" width={84} height={28} />
            </Link>
          </div>

          <nav className="flex-1 p-3">
            <ul className="grid gap-2">
              <li>
                <Link
                  href="/dashboard"
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium",
                    "bg-primary/10 text-primary",
                  )}
                >
                  <Ticket className="h-4 w-4" />
                  <span>Transaction</span>
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent"
                >
                  <TimerReset className="h-4 w-4" />
                  <span>Resend Voucher</span>
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent"
                >
                  <Activity className="h-4 w-4" />
                  <span>Log Activity</span>
                </Link>
              </li>
            </ul>
          </nav>

          <div className="mt-auto p-3 border-t">
            <Button
              variant="secondary"
              className="w-full justify-start"
              asChild
            >
              <Link href="/">
                <LogOut className="h-4 w-4 mr-2" /> Logout
              </Link>
            </Button>
          </div>
        </aside>

        {/* Main content */}
        <main className="p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
