import StudentDetails from '@/components/students/student-details';
import { getStudents } from '@/services/student-service';
import { calculateAggregateAndRank } from '@/lib/analysis';

export default async function StudentsPage() {
  const students = await getStudents();
  const rankedStudents = calculateAggregateAndRank(students);

  return (
    <main className="flex-1 container mx-auto p-4 sm:p-6 lg:p-8">
      <StudentDetails students={rankedStudents} />
    </main>
  );
}
