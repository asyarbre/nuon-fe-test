"use client";

import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type {
  CreateTransactionFormData,
  CreateTransactionPayload,
} from "@/types/CreateTransaction";

interface AddTransactionSheetProps {
  children?: React.ReactNode;
}

export function AddTransactionSheet({ children }: AddTransactionSheetProps) {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<CreateTransactionFormData>({
    msisdn: "",
    trx_id: "",
    trx_date: new Date().toISOString().split("T")[0], // Default to today
    item: "",
    voucher_code: "",
    status: "success",
  });

  const router = useRouter();

  const handleInputChange = (
    field: keyof CreateTransactionFormData,
    value: string,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Convert form data to API payload
      const payload: CreateTransactionPayload = {
        ...formData,
        status: formData.status === "success" ? 1 : 0,
      };

      const response = await fetch("http://localhost:5000/api/v1/transaction", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Reset form and close sheet
      setFormData({
        msisdn: "",
        trx_id: "",
        trx_date: new Date().toISOString().split("T")[0],
        item: "",
        voucher_code: "",
        status: "success",
      });
      setOpen(false);

      // Show success toast
      toast.success("Transaction created successfully!", {
        description: `Transaction ID: ${formData.trx_id}`,
      });

      // Refresh the page to show new transaction
      router.refresh();
    } catch (error) {
      console.error("Error creating transaction:", error);
      
      // Show error toast
      toast.error("Failed to create transaction", {
        description: error instanceof Error ? error.message : "An unexpected error occurred",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const isFormValid = () => {
    return (
      formData.msisdn.trim() !== "" &&
      formData.trx_id.trim() !== "" &&
      formData.trx_date.trim() !== "" &&
      formData.item.trim() !== "" &&
      formData.voucher_code.trim() !== ""
    );
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        {children || (
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" /> Add Transaction
          </Button>
        )}
      </SheetTrigger>
      <SheetContent className="sm:max-w-md px-6">
        <SheetHeader>
          <SheetTitle>Add New Transaction</SheetTitle>
          <SheetDescription>
            Create a new transaction by filling out the form below.
          </SheetDescription>
        </SheetHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-6">
          <div className="space-y-2">
            <Label htmlFor="msisdn">MSISDN</Label>
            <Input
              id="msisdn"
              placeholder="e.g. 6281220181270"
              value={formData.msisdn}
              onChange={(e) => handleInputChange("msisdn", e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="trx_id">Transaction ID</Label>
            <Input
              id="trx_id"
              placeholder="e.g. TSEL_ITM_003"
              value={formData.trx_id}
              onChange={(e) => handleInputChange("trx_id", e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="trx_date">Transaction Date</Label>
            <Input
              id="trx_date"
              type="date"
              value={formData.trx_date}
              onChange={(e) => handleInputChange("trx_date", e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="item">Item</Label>
            <Input
              id="item"
              placeholder="e.g. FF23"
              value={formData.item}
              onChange={(e) => handleInputChange("item", e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="voucher_code">Voucher Code</Label>
            <Input
              id="voucher_code"
              placeholder="e.g. 6T9JNBFWYRNQGUHN"
              value={formData.voucher_code}
              onChange={(e) =>
                handleInputChange("voucher_code", e.target.value)
              }
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select
              value={formData.status}
              onValueChange={(value: "success" | "failed") =>
                handleInputChange("status", value)
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="success">Success</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!isFormValid() || isLoading}
              className="flex-1"
            >
              {isLoading ? "Creating..." : "Create Transaction"}
            </Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}
