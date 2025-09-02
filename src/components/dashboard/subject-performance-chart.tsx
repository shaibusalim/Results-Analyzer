'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen } from 'lucide-react';
import { ChartTooltipContent, ChartContainer, ChartConfig } from '@/components/ui/chart';

interface SubjectPerformanceChartProps {
  data: {
    subject: string;
    average: number;
  }[];
}

const chartConfig = {
  average: {
    label: 'Avg. Grade',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;


export default function SubjectPerformanceChart({ data }: SubjectPerformanceChartProps) {
  const sortedData = [...data].sort((a, b) => a.average - b.average);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BookOpen className="text-primary"/>
          Subject Performance
        </CardTitle>
        <CardDescription>Average grade per subject. Lower is better.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ChartContainer config={chartConfig} className="h-full w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sortedData} layout="vertical" margin={{ left: 10, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" dataKey="average" domain={[1, 9]} ticks={[1, 3, 5, 7, 9]} reversed={true} />
                <YAxis 
                  dataKey="subject" 
                  type="category" 
                  width={80} 
                  tick={{ fontSize: 12 }} 
                  tickFormatter={(value: string) => value.split(' ')[0]} 
                />
                <Tooltip 
                  cursor={{ fill: 'hsl(var(--muted))' }}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Bar dataKey="average" name="Avg. Grade" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}
