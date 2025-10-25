"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import type { SensorData } from "@/lib/types";
import { firebaseService } from "@/lib/firebase-service";
import { parseISO } from "date-fns";
import { useToast } from "@/hooks/use-toast";

import DashboardHeader from "./header";
import StatCards from "./stat-cards";
import DataCharts from "./data-charts";
import DataTable from "./data-table";
import { Skeleton } from "@/components/ui/skeleton";

const FIREBASE_PROJECT_ID = "firesys-3pqvt";

export default function PorosityMeterDashboard() {
  const [isConnecting, setIsConnecting] = useState(true);
  const [isConnected, setIsConnected] = useState(false);
  const [allData, setAllData] = useState<SensorData[]>([]);
  const [dateRange, setDateRange] = useState<{ from: Date; to: Date } | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const connectToFirebase = async () => {
      setIsConnecting(true);
      const success = await firebaseService.connect(FIREBASE_PROJECT_ID);
      setIsConnecting(false);
      setIsConnected(success);
      if (success) {
        toast({
          title: "Connection Successful",
          description: `Connected to project: ${FIREBASE_PROJECT_ID}`,
        });
      } else {
        toast({
          title: "Connection Failed",
          description: "Could not connect to Firebase. Please check your connection or project setup.",
          variant: "destructive",
        });
      }
    };
    
    connectToFirebase();
  }, [toast]);

  useEffect(() => {
    if (isConnected) {
      const unsubscribe = firebaseService.onData(setAllData);
      return () => {
        unsubscribe();
        firebaseService.disconnect();
      };
    }
  }, [isConnected]);

  const handleClearData = async () => {
    await firebaseService.clearAllData();
    toast({
      title: "Data Cleared",
      description: "All sensor data has been removed.",
    });
  };

  const filteredData = useMemo(() => {
    if (!dateRange) return allData;
    return allData.filter(d => {
      const readingDate = parseISO(d.datetime);
      return readingDate >= dateRange.from && readingDate <= dateRange.to;
    });
  }, [allData, dateRange]);

  const latestData = useMemo(() => {
    return filteredData.length > 0 ? filteredData[filteredData.length - 1] : undefined;
  }, [filteredData]);
  
  const handleDateRangeChange = useCallback((range: { from: Date; to: Date } | null) => {
    setDateRange(range);
    if(range) {
       toast({
        title: 'Date Range Updated',
        description: `Showing data from ${range.from.toLocaleDateString()} to ${range.to.toLocaleDateString()}`,
      });
    } else {
       toast({
        title: 'Date Filter Cleared',
        description: 'Showing all available data.',
      });
    }
  }, [toast]);

  return (
    <div className="flex flex-col gap-8 p-4 md:p-8">
      <DashboardHeader
        projectId={FIREBASE_PROJECT_ID}
        isConnected={isConnected}
        onClearData={handleClearData}
        onDateRangeChange={handleDateRangeChange}
        dataToExport={filteredData}
      />

      {isConnecting ? (
        <div className="space-y-8">
          <div className="grid gap-4 md:grid-cols-3">
            <Skeleton className="h-32 rounded-xl" />
            <Skeleton className="h-32 rounded-xl" />
            <Skeleton className="h-32 rounded-xl" />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Skeleton className="h-80 rounded-xl" />
            <Skeleton className="h-80 rounded-xl" />
          </div>
        </div>
      ) : !isConnected ? (
         <div className="flex flex-col items-center justify-center text-center p-16 border-2 border-dashed rounded-xl">
            <h2 className="text-2xl font-bold">Connection Failed</h2>
            <p className="text-muted-foreground mt-2">Could not connect to Firebase. Please check your project configuration.</p>
        </div>
      ) : (
        <>
          <StatCards latestData={latestData} />
          <DataCharts data={filteredData} />
          <DataTable data={filteredData} />
        </>
      )}
    </div>
  );
}
