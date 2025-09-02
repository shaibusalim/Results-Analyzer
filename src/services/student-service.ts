import clientPromise from '@/lib/mongodb';
import type { Student } from '@/types/student';

export async function getStudents(): Promise<Student[]> {
  if (!process.env.MONGODB_URI || process.env.MONGODB_URI === 'your_mongodb_connection_string_here') {
    return [];
  }
  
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
    // Return empty array on error so the app doesn't crash
    return [];
  }
}
