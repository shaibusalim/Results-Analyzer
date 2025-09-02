import clientPromise from '@/lib/mongodb';
import type { Student } from '@/types/student';

export async function getStudents(): Promise<Student[]> {
  try {
    const client = await clientPromise;
    const db = client.db(); // Use default DB from connection string

    const students = await db
      .collection('students')
      .find({})
      .toArray();

    // The _id from MongoDB is an ObjectId, we need to convert it to a string.
    return JSON.parse(JSON.stringify(students));
  } catch (e) {
    console.error('Failed to fetch students', e);
    return [];
  }
}
