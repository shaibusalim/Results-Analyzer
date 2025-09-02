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
import { useMemo } from 'react';
import Link from 'next/link';
import { Button } from '../ui/button';
import { ArrowLeft } from 'lucide-react';

interface StudentDetailsProps {
  students: Student[];
}

export default function StudentDetails({ students }: StudentDetailsProps) {
  const allSubjects = useMemo(() => {
    const subjects = new Set<string>();
    students.forEach(student => {
      student.results.forEach(result => {
        subjects.add(result.subject);
      });
    });
    return Array.from(subjects).sort();
  }, [students]);

  const getGradeForSubject = (student: Student, subject: string) => {
    const result = student.results.find(r => r.subject === subject);
    return result ? result.grade : '-';
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle>Student Details</CardTitle>
                <CardDescription>A detailed breakdown of each student&apos;s performance.</CardDescription>
            </div>
            <Button asChild variant="outline">
                <Link href="/">
                    <ArrowLeft />
                    Back to Dashboard
                </Link>
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-auto">
          <Table>
            <TableHeader className="sticky top-0 bg-card">
              <TableRow>
                <TableHead>Student Name</TableHead>
                <TableHead>Index Number</TableHead>
                <TableHead className="font-bold">Aggregate</TableHead>
                {allSubjects.map(subject => (
                  <TableHead key={subject}>{subject}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.map((student) => (
                <TableRow key={student.id}>
                  <TableCell className="font-medium">{student.name}</TableCell>
                  <TableCell>{student.indexNumber}</TableCell>
                  <TableCell className="font-bold">{student.aggregate}</TableCell>
                  {allSubjects.map(subject => (
                    <TableCell key={subject} className="text-center">
                      {getGradeForSubject(student, subject)}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
