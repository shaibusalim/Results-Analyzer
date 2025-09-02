import type { Student } from '@/types/student';

const subjects = [
  "English Language", "Social Studies", "Mathematics", "Integrated Science", 
  "BDT (Pre-Technical)", "Ghanaian Language", "French", "Computing", 
  "Religious & Moral Education"
];

const generateRandomGrade = () => Math.floor(Math.random() * 9) + 1; // Grades 1-9

const studentNames = [
  "Kwame Nkrumah", "Ama Ata Aidoo", "Kofi Annan", "Yaa Asantewaa", "Efua Sutherland",
  "Osei Tutu", "Francisca Oteng-Mensah", "Abena Osei-Asare", "Kwesi Amissah-Arthur", "John Mahama",
  "Nana Akufo-Addo", "Akua Donkor", "Mahamudu Bawumia", "Jane Naana Opoku-Agyemang", "Asamoah Gyan",
  "Michael Essien", "Shatta Wale", "Sarkodie", "Stonebwoy", "Wiyaala"
];

export const mockStudentData: Student[] = studentNames.map((name, index) => ({
  id: `s${index + 1}`,
  name: name,
  indexNumber: `1090101${String(index + 1).padStart(3, '0')}`,
  results: subjects.map(subject => ({
    subject: subject,
    grade: generateRandomGrade(),
  })),
}));
