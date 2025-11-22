"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function SOSPage() {
  const [isSent, setIsSent] = useState(false);

  const handleSosClick = () => {
    if (isSent) return;
    setIsSent(true);
    // In a real app, this would trigger the SOS call with location data.
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 text-center">
      {isSent ? (
        <div className="flex flex-col items-center gap-6 animate-in fade-in duration-500">
          <CheckCircle className="w-24 h-24 text-primary" />
          <h1 className="text-4xl font-bold">SOS Sent</h1>
          <p className="text-muted-foreground max-w-sm">
            Rescuers have been notified of your location. Stay put if it is safe to do so.
          </p>
          <Link href="/" passHref>
            <Button variant="outline">Return to Home</Button>
          </Link>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-6">
          <button
            onClick={handleSosClick}
            className="relative flex items-center justify-center w-64 h-64 rounded-full bg-destructive/20 text-destructive shadow-lg transition-transform active:scale-95"
            aria-label="Activate SOS"
          >
            <span className="absolute inline-flex h-full w-full rounded-full bg-destructive/80 opacity-75 animate-ping"></span>
            <div className="relative flex flex-col items-center justify-center w-56 h-56 rounded-full bg-destructive text-destructive-foreground">
              <ShieldAlert className="w-24 h-24" />
              <span className="text-4xl font-bold tracking-widest">SOS</span>
            </div>
          </button>
          <h1 className="text-4xl font-bold">Emergency SOS</h1>
          <p className="text-muted-foreground max-w-xs">
            Tap the button to alert rescuers with your current location. Only use in a genuine emergency.
          </p>
          <Link href="/" passHref>
            <Button variant="ghost">Cancel</Button>
          </Link>
        </div>
      )}
    </main>
  );
}
