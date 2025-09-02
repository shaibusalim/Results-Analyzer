import type { Student } from '@/types/student';

const PASS_AGGREGATE = 36;
const NUM_AGGREGATE_SUBJECTS = 6;

export function calculateAggregateAndRank(students: Student[]): Student[] {
  const studentsWithAggregates = students.map(student => {
    const sortedGrades = [...student.results].sort((a, b) => a.grade - b.grade);
    const aggregate = sortedGrades
      .slice(0, NUM_AGGREGATE_SUBJECTS)
      .reduce((sum, result) => sum + result.grade, 0);
    return { ...student, aggregate };
  });

  const rankedStudents = [...studentsWithAggregates].sort((a, b) => {
    if (a.aggregate && b.aggregate) {
      return a.aggregate - b.aggregate;
    }
    return 0;
  });

  return rankedStudents.map((student, index) => ({
    ...student,
    rank: index + 1,
  }));
}

export function getPerformanceStats(rankedStudents: Student[]) {
  const totalStudents = rankedStudents.length;

  if (totalStudents === 0) {
    return {
      totalStudents: 0,
      passRate: 0,
      failRate: 0,
      subjectAverages: [],
      topStudents: [],
      bestPerformingSubject: { subject: 'N/A', average: 0 },
      worstPerformingSubject: { subject: 'N/A', average: 0 },
    };
  }
  
  const passedStudents = rankedStudents.filter(s => s.aggregate && s.aggregate <= PASS_AGGREGATE).length;
  const passRate = (passedStudents / totalStudents) * 100;
  const failRate = 100 - passRate;

  const subjectTotals: { [key: string]: { total: number; count: number } } = {};
  rankedStudents.forEach(student => {
    student.results.forEach(result => {
      if (!subjectTotals[result.subject]) {
        subjectTotals[result.subject] = { total: 0, count: 0 };
      }
      subjectTotals[result.subject].total += result.grade;
      subjectTotals[result.subject].count++;
    });
  });

  const subjectAverages = Object.entries(subjectTotals).map(([subject, data]) => ({
    subject,
    average: parseFloat((data.total / data.count).toFixed(2)),
  }));

  const sortedSubjects = [...subjectAverages].sort((a, b) => a.average - b.average);
  const bestPerformingSubject = sortedSubjects[0] || { subject: 'N/A', average: 0 };
  const worstPerformingSubject = sortedSubjects[sortedSubjects.length - 1] || { subject: 'N/A', average: 0 };
  
  const topStudents = rankedStudents.slice(0, 5);

  return {
    totalStudents,
    passRate,
    failRate,
    subjectAverages,
    topStudents,
    bestPerformingSubject,
    worstPerformingSubject,
  };
}
