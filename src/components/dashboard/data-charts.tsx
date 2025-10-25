"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import type { SensorData } from "@/lib/types";
import { parseISO, format } from "date-fns";

interface DataChartsProps {
  data: SensorData[];
}

const chartConfig = {
  temperature: {
    label: "Temperature (°C)",
    color: "hsl(var(--chart-1))",
  },
  humidity: {
    label: "Humidity (%)",
    color: "hsl(var(--chart-2))",
  },
  soil_moisture_percent: {
    label: "Soil Moisture (%)",
    color: "hsl(var(--chart-4))",
  },
} satisfies ChartConfig;

export default function DataCharts({ data }: DataChartsProps) {
  const chartData = data.map(d => ({
    ...d,
    datetime: parseISO(d.datetime),
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-2 bg-background border rounded-lg shadow-lg">
            <p className="label font-bold">{`${format(label, 'MMM d, HH:mm')}`}</p>
            {payload.map((p: any) => (
                <p key={p.dataKey} style={{ color: p.color }}>{`${p.name}: ${p.value.toFixed(2)}`}</p>
            ))}
        </div>
      );
    }
    return null;
  };
  
  return (
    <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-3">
        <Card className="shadow-lg">
            <CardHeader>
                <CardTitle>Temperature Over Time</CardTitle>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="h-64 w-full">
                    <LineChart data={chartData}>
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="datetime"
                            tickFormatter={(tick) => format(tick, 'HH:mm')}
                            type="number"
                            domain={['dataMin', 'dataMax']}
                            scale="time"
                        />
                        <YAxis domain={['dataMin - 2', 'dataMax + 2']}/>
                        <Tooltip content={<CustomTooltip />} />
                        <Line type="monotone" dataKey="temperature" name="Temperature" stroke={chartConfig.temperature.color} strokeWidth={2} dot={false} />
                    </LineChart>
                </ChartContainer>
            </CardContent>
        </Card>
        <Card className="shadow-lg">
            <CardHeader>
                <CardTitle>Humidity Over Time</CardTitle>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="h-64 w-full">
                    <LineChart data={chartData}>
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="datetime"
                            tickFormatter={(tick) => format(tick, 'HH:mm')}
                            type="number"
                            domain={['dataMin', 'dataMax']}
                            scale="time"
                        />
                        <YAxis domain={['dataMin - 5', 'dataMax + 5']} />
                        <Tooltip content={<CustomTooltip />} />
                        <Line type="monotone" dataKey="humidity" name="Humidity" stroke={chartConfig.humidity.color} strokeWidth={2} dot={false} />
                    </LineChart>
                </ChartContainer>
            </CardContent>
        </Card>
        <Card className="shadow-lg">
            <CardHeader>
                <CardTitle>Soil Moisture Over Time</CardTitle>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="h-64 w-full">
                    <LineChart data={chartData}>
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="datetime"
                            tickFormatter={(tick) => format(tick, 'HH:mm')}
                            type="number"
                            domain={['dataMin', 'dataMax']}
                            scale="time"
                        />
                        <YAxis domain={['dataMin - 5', 'dataMax + 5']} />
                        <Tooltip content={<CustomTooltip />} />
                        <Line type="monotone" dataKey="soil_moisture_percent" name="Soil Moisture" stroke={chartConfig.soil_moisture_percent.color} strokeWidth={2} dot={false} />
                    </LineChart>
                </ChartContainer>
            </CardContent>
        </Card>
    </div>
  );
}
