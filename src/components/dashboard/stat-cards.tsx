"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Thermometer, Droplets, Waves } from "lucide-react";
import type { SensorData } from "@/lib/types";

interface StatCardsProps {
  latestData?: SensorData;
}

const StatCard = ({ icon, title, value, unit }: { icon: React.ReactNode, title: string, value: string, unit: string }) => (
    <Card className="shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">{unit}</p>
      </CardContent>
    </Card>
);


export default function StatCards({ latestData }: StatCardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <StatCard
        icon={<Thermometer className="h-4 w-4 text-muted-foreground" />}
        title="Temperature"
        value={latestData ? `${latestData.temperature.toFixed(1)}` : "-"}
        unit="°C"
      />
      <StatCard
        icon={<Droplets className="h-4 w-4 text-muted-foreground" />}
        title="Humidity"
        value={latestData ? `${latestData.humidity.toFixed(1)}` : "-"}
        unit="%"
      />
      <StatCard
        icon={<Waves className="h-4 w-4 text-muted-foreground" />}
        title="Soil Moisture"
        value={latestData ? `${latestData.soil_moisture_percent.toFixed(1)}` : "-"}
        unit="%"
      />
    </div>
  );
}
