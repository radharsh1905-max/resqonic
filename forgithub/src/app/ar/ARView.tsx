"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw, MessageCircleWarning, CameraOff, MoveRight } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ARArrowIcon } from "@/components/icons/ARArrowIcon";
import { recalculateRouteOnGpsLoss, type RecalculateRouteOnGpsLossOutput } from "@/ai/flows/ar-routing-on-gps-loss";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export default function ARView() {
  const [routeInfo, setRouteInfo] = useState({ distance: 12, exit: "Safest Exit" });
  const [isLoading, setIsLoading] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [showArrow, setShowArrow] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    const getCameraPermission = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        console.error("Camera API not supported in this browser.");
        setHasCameraPermission(false);
        toast({
          variant: "destructive",
          title: "Unsupported Browser",
          description: "Your browser does not support the camera features needed for AR.",
        });
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
            video: { facingMode: "environment" } 
        });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error("Error accessing camera:", error);
        setHasCameraPermission(false);
        toast({
          variant: "destructive",
          title: "Camera Access Denied",
          description: "Please enable camera permissions in your browser settings to use this app.",
        });
      }
    };

    getCameraPermission();

    // Trigger arrow animation
    const timer = setTimeout(() => setShowArrow(true), 500);
    return () => clearTimeout(timer);
  }, [toast]);


  const handleReroute = async () => {
    setIsLoading(true);
    setShowArrow(false);
    try {
      const result: RecalculateRouteOnGpsLossOutput = await recalculateRouteOnGpsLoss({
        currentLocationDescription: "In a long hallway, facing a wooden door at the far end. There are office doors on the left.",
        destinationDescription: "The nearest safe exit.",
        previousRouteInstructions: "Proceed straight for 20 meters and turn right.",
      });
      
      setRouteInfo({
        distance: Math.round(result.estimatedDistanceMeters),
        exit: "New Route", 
      });

      toast({
        title: "Route Recalculated",
        description: result.newRouteInstructions,
      });

    } catch (error) {
      console.error("Rerouting failed:", error);
      toast({
        variant: "destructive",
        title: "Rerouting Failed",
        description: "Could not calculate a new route. Please assess your surroundings.",
      });
    } finally {
      setIsLoading(false);
      setTimeout(() => setShowArrow(true), 200);
    }
  };

  return (
    <div className="relative w-full h-full">
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        playsInline
        muted
      />
      <div className="absolute inset-0 bg-black/30" />
      
      {hasCameraPermission === false && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-20">
            <Alert variant="destructive" className="max-w-sm">
                <CameraOff className="h-4 w-4" />
                <AlertTitle>Camera Access Required</AlertTitle>
                <AlertDescription>
                    Please allow camera access in your browser settings to use the AR feature. You may need to refresh the page after granting permission.
                </AlertDescription>
            </Alert>
        </div>
      )}

      <div className="relative z-10 flex flex-col h-full text-white p-6">
        <header className="flex justify-between items-start">
            <Badge variant="outline" className="bg-background/20 backdrop-blur-sm border-white/50">ECPS — Offline</Badge>
            <div className="bg-destructive/50 border border-destructive rounded-full p-2">
                <AlertTriangle className="w-8 h-8 text-yellow-300 animate-pulse" />
            </div>
        </header>

        <main className="flex-grow flex flex-col items-center justify-center pb-8">
            <div className="absolute top-1/3 text-center px-4">
                <p className="font-medium text-lg drop-shadow-md">Point phone forward <MoveRight className="inline-block" /> follow green arrows</p>
            </div>
          <ARArrowIcon className={cn(
              "w-48 h-48 drop-shadow-2xl transition-all duration-700 ease-in-out",
              showArrow ? "opacity-90 translate-y-0" : "opacity-0 -translate-y-10"
          )} />
          <div className="mt-8 bg-black/50 backdrop-blur-sm rounded-lg px-4 py-2">
            {isLoading ? (
              <Skeleton className="h-6 w-48 bg-muted/50" />
            ) : (
              <p className="text-2xl font-bold tracking-wide text-white">
                {routeInfo.exit} &rarr; {routeInfo.distance}m
              </p>
            )}
          </div>
        </main>

        <footer className="flex justify-between items-center">
          <Button variant="secondary" size="lg" onClick={handleReroute} disabled={isLoading}>
            <RefreshCw className={isLoading ? "animate-spin" : ""} />
            Re-route
          </Button>
          <Link href="/sos" passHref>
            <Button variant="destructive" size="lg" className="h-16 w-16 rounded-full p-0">
              <MessageCircleWarning className="w-8 h-8" />
              <span className="sr-only">SOS</span>
            </Button>
          </Link>
        </footer>
      </div>
    </div>
  );
}
