export type SubjectGrade = {
  subject: string;
  grade: number; // BECE grades are 1 (best) to 9 (worst)
};

export type Student = {
  id: string;
  name: string;
  indexNumber: string;
  results: SubjectGrade[];
  aggregate?: number;
  rank?: number;
};
