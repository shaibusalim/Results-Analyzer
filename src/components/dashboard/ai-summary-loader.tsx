import { generatePerformanceSummary } from '@/ai/flows/generate-performance-summary';
import type { getPerformanceStats } from '@/lib/analysis';
import { AiSummaryDisplay } from './ai-summary';

interface AiSummaryLoaderProps {
  results: ReturnType<typeof getPerformanceStats>;
}

export default async function AiSummaryLoader({ results }: AiSummaryLoaderProps) {
  if (!results) return null;

  const topFiveStudents = results.topStudents.map(s => `${s.name} (Agg: ${s.aggregate})`).join(', ');
  const weakestSubjects = results.subjectAverages
    .sort((a, b) => b.average - a.average)
    .slice(0, 3)
    .map(s => `${s.subject} (Avg: ${s.average})`)
    .join(', ');

  const resultsSummary = `Analyzed ${results.totalStudents} students. The pass rate is ${results.passRate.toFixed(1)}%.`;

  const { summary } = await generatePerformanceSummary({
    resultsSummary,
    topFiveStudents,
    weakestSubjects,
  });

  return <AiSummaryDisplay summary={summary} />;
}
