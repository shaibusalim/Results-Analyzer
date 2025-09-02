'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { Student } from '@/types/student';
import { Badge } from '../ui/badge';
import { Trophy } from 'lucide-react';

interface StudentRankingTableProps {
  students: Student[];
}

export default function StudentRankingTable({ students }: StudentRankingTableProps) {
  const getRankBadge = (rank: number) => {
    if (rank === 1) return 'bg-yellow-400 hover:bg-yellow-400 text-yellow-900';
    if (rank === 2) return 'bg-gray-300 hover:bg-gray-300 text-gray-800';
    if (rank === 3) return 'bg-yellow-600 hover:bg-yellow-600 text-yellow-100';
    return 'bg-secondary text-secondary-foreground';
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Trophy className="text-primary"/>
            Student Rankings
        </CardTitle>
        <CardDescription>Students ranked by performance (best 6 subjects).</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-auto max-h-[600px]">
          <Table>
            <TableHeader className="sticky top-0 bg-card">
              <TableRow>
                <TableHead className="w-[80px]">Rank</TableHead>
                <TableHead>Student Name</TableHead>
                <TableHead>Index Number</TableHead>
                <TableHead className="text-right">Aggregate</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.map((student) => (
                <TableRow key={student.id}>
                  <TableCell>
                    <Badge variant="outline" className={`font-bold ${getRankBadge(student.rank ?? 0)}`}>
                      {student.rank}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium">{student.name}</TableCell>
                  <TableCell>{student.indexNumber}</TableCell>
                  <TableCell className="text-right font-bold">{student.aggregate}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
