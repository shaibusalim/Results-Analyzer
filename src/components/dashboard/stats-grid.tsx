'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, CheckCircle, XCircle, BookOpen, AlertTriangle, ArrowUp, ArrowDown } from 'lucide-react';
import type { getPerformanceStats } from '@/lib/analysis';

type Stats = ReturnType<typeof getPerformanceStats>;

interface StatsGridProps {
  stats: Stats;
}

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ElementType;
  description?: string;
  colorClass: string;
}

function StatCard({ title, value, icon: Icon, description, colorClass }: StatCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className={`h-5 w-5 ${colorClass}`} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {description && <p className="text-xs text-muted-foreground">{description}</p>}
      </CardContent>
    </Card>
  );
}

export default function StatsGrid({ stats }: StatsGridProps) {
  if (!stats) return null;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Total Students"
        value={stats.totalStudents.toString()}
        icon={Users}
        colorClass="text-primary"
      />
      <StatCard
        title="Pass / Fail Rate"
        value={`${stats.passRate.toFixed(1)}%`}
        icon={CheckCircle}
        description={`${stats.failRate.toFixed(1)}% failed`}
        colorClass={stats.passRate > 50 ? "text-green-500" : "text-red-500"}
      />
      <StatCard
        title="Best Subject"
        value={stats.bestPerformingSubject.subject}
        icon={ArrowUp}
        description={`Avg. Grade: ${stats.bestPerformingSubject.average.toFixed(1)}`}
        colorClass="text-green-500"
      />
      <StatCard
        title="Weakest Subject"
        value={stats.worstPerformingSubject.subject}
        icon={ArrowDown}
        description={`Avg. Grade: ${stats.worstPerformingSubject.average.toFixed(1)}`}
        colorClass="text-red-500"
      />
    </div>
  );
}
