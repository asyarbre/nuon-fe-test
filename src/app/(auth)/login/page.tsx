import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export const metadata = {
  title: "Login",
  description: "Login with your email to receive an OTP",
};

export default function LoginPage() {
  return (
    <div className="min-h-[100svh] flex items-center justify-center p-6">
      <Card className="w-full max-w-sm">
        <CardHeader className="flex items-center gap-2 text-center">
          <Image src="/nuon.png" alt="Nuon" width={150} height={150} priority />
        </CardHeader>
        <CardContent>
          <form className="grid gap-4" action="#" method="post">
            <div className="grid gap-2">
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="Email"
                required
                autoComplete="email"
                inputMode="email"
                className="py-6"
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground py-6"
              asChild
            >
              <Link href="/otp">Send OTP</Link>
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
