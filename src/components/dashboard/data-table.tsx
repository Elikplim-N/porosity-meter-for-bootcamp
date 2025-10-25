"use client";

import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { SensorData } from "@/lib/types";
import { parseISO, format } from 'date-fns';

interface DataTableProps {
  data: SensorData[];
}

const ROWS_PER_PAGE = 10;

export default function DataTable({ data }: DataTableProps) {
    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = Math.ceil(data.length / ROWS_PER_PAGE);
    const startIndex = (currentPage - 1) * ROWS_PER_PAGE;
    const endIndex = startIndex + ROWS_PER_PAGE;
    const currentData = data.slice(startIndex, endIndex);

    const goToNextPage = () => {
        setCurrentPage((page) => Math.min(page + 1, totalPages));
    };

    const goToPreviousPage = () => {
        setCurrentPage((page) => Math.max(page - 1, 1));
    };

    return (
        <Card className="shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>All Sensor Readings</CardTitle>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>Page {currentPage} of {totalPages}</span>
                    <div className="flex items-center gap-1">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={goToPreviousPage}
                            disabled={currentPage === 1}
                        >
                            Previous
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={goToNextPage}
                            disabled={currentPage === totalPages || data.length === 0}
                        >
                            Next
                        </Button>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-96">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date & Time</TableHead>
                                <TableHead className="text-right">Temp (°C)</TableHead>
                                <TableHead className="text-right">Humidity (%)</TableHead>
                                <TableHead className="text-right">Soil Moisture (%)</TableHead>
                                <TableHead className="text-right">Soil Moisture (Raw)</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {currentData.length > 0 ? currentData.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell>{format(parseISO(item.datetime), "MMM d, yyyy HH:mm:ss")}</TableCell>
                                    <TableCell className="text-right">{item.temperature.toFixed(2)}</TableCell>
                                    <TableCell className="text-right">{item.humidity.toFixed(2)}</TableCell>
                                    <TableCell className="text-right">{item.soil_moisture_percent.toFixed(2)}</TableCell>
                                    <TableCell className="text-right">{item.soil_moisture_raw.toFixed(0)}</TableCell>
                                </TableRow>
                            )) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center">No data available for the selected range.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </ScrollArea>
            </CardContent>
        </Card>
    );
}
