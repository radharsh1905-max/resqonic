import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, ShieldAlert, HeartPulse } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-8">
      <div className="text-center mb-12">
        <h1 className="text-6xl font-bold text-primary tracking-tighter">
          ResQonic
        </h1>
        <p className="text-muted-foreground mt-2">Emergency Evacuation Assistance</p>
      </div>

      <div className="grid grid-cols-1 gap-4 w-full max-w-sm">
        <Link href="/ar" passHref>
          <Button size="lg" className="w-full justify-between h-16 text-lg">
            Start AR Guidance
            <ArrowRight />
          </Button>
        </Link>
        <Link href="/rescuer" passHref>
          <Button variant="secondary" size="lg" className="w-full justify-between h-16 text-lg">
            Rescuer Mode
            <HeartPulse />
          </Button>
        </Link>
        <Link href="/sos" passHref>
          <Button variant="destructive" size="lg" className="w-full justify-between h-16 text-lg">
            Emergency SOS
            <ShieldAlert />
          </Button>
        </Link>
      </div>
    </main>
  );
}
