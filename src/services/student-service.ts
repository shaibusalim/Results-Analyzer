import clientPromise from '@/lib/mongodb';
import type { Student } from '@/types/student';
import { ObjectId } from 'mongodb';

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
    return students.map(student => ({
      ...student,
      id: student._id.toString(),
    })) as Student[];
  } catch (e) {
    console.error('Failed to fetch students', e);
    // Return empty array on error so the app doesn't crash
    return [];
  }
}

export async function addStudents(students: Omit<Student, 'id'>[]): Promise<void> {
    if (!process.env.MONGODB_URI || process.env.MONGODB_URI === 'your_mongodb_connection_string_here') {
    console.warn('MongoDB URI not configured. Skipping database write.');
    return;
  }
  
  try {
    const client = await clientPromise;
    const db = client.db();
    
    // We can't assume the document has a specific shape other than what we're inserting
    const documentsToInsert = students.map(s => ({
        ...s,
        _id: new ObjectId(), // Generate a new ID
    }));

    await db.collection('students').insertMany(documentsToInsert);
  } catch(e) {
    console.error('Failed to insert students', e);
    throw new Error('Could not save student data to the database.');
  }
}
