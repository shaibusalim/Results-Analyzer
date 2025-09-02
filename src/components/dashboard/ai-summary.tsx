'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot, Sparkles } from 'lucide-react';

interface AiSummaryDisplayProps {
  summary: string;
}

export function AiSummaryDisplay({ summary }: AiSummaryDisplayProps) {
  // Basic formatting for display
  const summaryPoints = summary.split('- ').filter(p => p.trim() !== '');

  return (
    <Card className="bg-primary/5 border-primary/20">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Sparkles className="text-primary h-5 w-5" />
          AI Generated Insights
        </CardTitle>
        <CardDescription>A summary of key trends and areas for improvement.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2 text-sm text-foreground/90">
          {summaryPoints.map((point, index) => (
            <li key={index} className="flex items-start gap-2">
              <Bot className="h-4 w-4 mt-1 shrink-0 text-primary" />
              <span>{point.trim()}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
