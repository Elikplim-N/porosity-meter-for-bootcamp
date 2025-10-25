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

export default function PorosityMeterDashboard() {
  const [projectId, setProjectId] = useState("");
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [allData, setAllData] = useState<SensorData[]>([]);
  const [dateRange, setDateRange] = useState<{ from: Date; to: Date } | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (isConnected) {
      const unsubscribe = firebaseService.onData(setAllData);
      return () => {
        unsubscribe();
        firebaseService.disconnect();
      };
    }
  }, [isConnected]);

  const handleConnect = async (newProjectId: string) => {
    if (!newProjectId) {
      toast({
        title: "Project ID Required",
        description: "Please enter a Firebase Project ID to connect.",
        variant: "destructive",
      });
      return;
    }
    setIsConnecting(true);
    setProjectId(newProjectId);
    const success = await firebaseService.connect(newProjectId);
    setIsConnecting(false);
    setIsConnected(success);
    if (success) {
      toast({
        title: "Connection Successful",
        description: `Connected to project: ${newProjectId}`,
      });
    } else {
      toast({
        title: "Connection Failed",
        description: "Could not connect. Please check the project ID.",
        variant: "destructive",
      });
    }
  };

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
        projectId={projectId}
        isConnected={isConnected}
        isConnecting={isConnecting}
        onConnect={handleConnect}
        onClearData={handleClearData}
        onDateRangeChange={handleDateRangeChange}
        dataToExport={filteredData}
      />

      {!isConnected ? (
        <div className="flex flex-col items-center justify-center text-center p-16 border-2 border-dashed rounded-xl">
            <h2 className="text-2xl font-bold">Welcome to PorosityMeter</h2>
            <p className="text-muted-foreground mt-2">Enter your Firebase Project ID above to view your sensor data.</p>
        </div>
      ) : isConnecting || (isConnected && allData.length === 0) ? (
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
