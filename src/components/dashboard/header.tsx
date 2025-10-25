"use client";

import { Droplets, Trash2, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import FirebaseConfig from "./firebase-config";
import DateRangeFilter from "./date-range-filter";
import type { SensorData } from "@/lib/types";

interface DashboardHeaderProps {
  projectId: string;
  isConnected: boolean;
  isConnecting: boolean;
  onConnect: (projectId: string) => void;
  onClearData: () => void;
  onDateRangeChange: (range: { from: Date; to: Date } | null) => void;
  dataToExport: SensorData[];
}

export default function DashboardHeader({
  projectId,
  isConnected,
  isConnecting,
  onConnect,
  onClearData,
  onDateRangeChange,
  dataToExport,
}: DashboardHeaderProps) {

  const handleExport = () => {
    if (dataToExport.length === 0) return;

    const headers = Object.keys(dataToExport[0]);
    const csvRows = [
      headers.join(','),
      ...dataToExport.map(row =>
        headers.map(header => JSON.stringify(row[header as keyof SensorData])).join(',')
      ),
    ];

    const csvContent = csvRows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    const timestamp = new Date().toISOString().slice(0, 10);
    link.setAttribute('download', `porosity-data-${timestamp}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary rounded-lg">
          <Droplets className="h-6 w-6 text-primary-foreground" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight">PorosityMeter</h1>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-2">
        <FirebaseConfig
          initialProjectId={projectId}
          isConnected={isConnected}
          isConnecting={isConnecting}
          onConnect={onConnect}
        />
        <div className="w-full sm:w-auto flex items-center gap-2">
          <DateRangeFilter onDateRangeChange={onDateRangeChange} disabled={!isConnected} />
          
          <Button variant="outline" size="icon" onClick={handleExport} disabled={!isConnected || dataToExport.length === 0} aria-label="Export to CSV">
            <Download className="h-4 w-4" />
          </Button>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" size="icon" disabled={!isConnected} aria-label="Clear All Data">
                <Trash2 className="h-4 w-4" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete all
                  sensor data from your database.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={onClearData}>
                  Continue
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </header>
  );
}
