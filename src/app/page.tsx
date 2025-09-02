import GradeAnalyzerDashboard from '@/components/grade-analyzer-dashboard';
import type { Student, PerformanceStats } from '@/types/student';

export type AnalysisResults = PerformanceStats & { rankedStudents: Student[] };

export default async function Home() {
  // No initial data is fetched from the database.
  // The dashboard will start in the uploader state.
  return <GradeAnalyzerDashboard initialResults={null} aiSummary={null} />;
}
