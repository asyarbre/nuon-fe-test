import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";

export const metadata = {
  title: "OTP",
  description: "Enter the OTP received to login",
};

export default function OtpPage() {
  return (
    <div className="min-h-[100svh] flex items-center justify-center p-6">
      <Card className="w-full max-w-sm">
        <CardHeader className="flex items-center gap-2 text-center">
          <Image src="/nuon.png" alt="Nuon" width={150} height={150} priority />
        </CardHeader>
        <CardContent>
          <form className="grid gap-4" action="#" method="post">
            <div className="grid gap-2">
              <Label htmlFor="otp" className="text-muted-foreground/80">
                Input OTP
              </Label>
              <InputOTP
                id="otp"
                maxLength={4}
                containerClassName="w-full"
                className="w-full"
              >
                <InputOTPGroup className="w-full gap-2">
                  <InputOTPSlot index={0} className="h-12 w-full flex-1" />
                  <InputOTPSlot index={1} className="h-12 w-full flex-1" />
                  <InputOTPSlot index={2} className="h-12 w-full flex-1" />
                  <InputOTPSlot index={3} className="h-12 w-full flex-1" />
                </InputOTPGroup>
              </InputOTP>
            </div>
            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground py-6"
            >
              Login
            </Button>
          </form>
          <p className="text-muted-foreground/80 mt-8">
            OTP Valid for 5 Minutes
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
