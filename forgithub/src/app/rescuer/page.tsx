"use client";

import { Button } from "@/components/ui/button";
import { MapPin, User, LocateFixed } from "lucide-react";

export default function RescuerModePage() {
  // Mock victim locations
  const victims = [
    { id: 1, top: "20%", left: "30%" },
    { id: 2, top: "50%", left: "60%" },
    { id: 3, top: "75%", left: "45%" },
  ];

  return (
    <main className="flex min-h-screen flex-col items-center p-4 sm:p-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-primary">Rescuer Mode</h1>
        <p className="text-muted-foreground">Victim locations based on SOS alerts.</p>
      </div>

      <div className="w-full max-w-4xl aspect-video bg-card border rounded-lg shadow-md relative overflow-hidden mb-8">
        {/* Placeholder for map tiles */}
        <div className="absolute inset-0 bg-grid-pattern"></div>
        <style jsx>{`
          .bg-grid-pattern {
            background-image: linear-gradient(hsl(var(--border)) 1px, transparent 1px), linear-gradient(to right, hsl(var(--border)) 1px, hsl(var(--card)) 1px);
            background-size: 2rem 2rem;
            opacity: 0.5;
          }
        `}</style>

        {victims.map((victim) => (
          <div
            key={victim.id}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ top: victim.top, left: victim.left }}
          >
            <div className="relative group">
              <MapPin className="w-8 h-8 text-destructive animate-bounce" />
              <div className="absolute bottom-full mb-2 w-max bg-popover text-popover-foreground text-sm px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity -translate-x-1/2 left-1/2 z-10">
                Victim {victim.id}
              </div>
            </div>
          </div>
        ))}
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center flex-col text-primary">
            <User className="w-8 h-8"/>
            <p className="font-bold">You</p>
        </div>
      </div>

      <Button size="lg">
        <LocateFixed/>
        Navigate to Nearest Victim
      </Button>
    </main>
  );
}
