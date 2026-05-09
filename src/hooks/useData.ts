import { useState, useEffect } from 'react';
import { db, auth } from '../lib/firebase';
import { collection, query, where, onSnapshot, orderBy, writeBatch, doc, getDocs, deleteDoc, updateDoc } from 'firebase/firestore';
import { useAuthState } from 'react-firebase-hooks/auth';
import { Course, Assignment } from '../types';
import { handleFirestoreError, OperationType } from '../lib/error-handler';

export function useData() {
  const [user] = useAuthState(auth);
  const [courses, setCourses] = useState<Course[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const coursesQuery = query(
      collection(db, 'courses'),
      where('userId', '==', user.uid)
    );

    const assignmentsQuery = query(
      collection(db, 'assignments'),
      where('userId', '==', user.uid),
      orderBy('deadline', 'asc')
    );

    const unsubscribeCourses = onSnapshot(
      coursesQuery,
      (snapshot) => {
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Course));
        setCourses(data);
        if (loading) setLoading(false);
      },
      (error) => handleFirestoreError(error, OperationType.LIST, 'courses')
    );

    const unsubscribeAssignments = onSnapshot(
      assignmentsQuery,
      (snapshot) => {
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Assignment));
        setAssignments(data);
      },
      (error) => handleFirestoreError(error, OperationType.LIST, 'assignments')
    );

    return () => {
      unsubscribeCourses();
      unsubscribeAssignments();
    };
  }, [user]);

  const addCourse = async (course: Omit<Course, 'id' | 'userId' | 'createdAt'>) => {
    if (!user) return;
    try {
      const batch = writeBatch(db);
      const newCourseRef = doc(collection(db, 'courses'));
      batch.set(newCourseRef, {
        ...course,
        userId: user.uid,
        createdAt: Date.now()
      });
      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'courses');
    }
  };

  const updateCourse = async (id: string, data: Partial<Course>) => {
    try {
      const ref = doc(db, 'courses', id);
      await updateDoc(ref, data);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `courses/${id}`);
    }
  };

  const deleteCourse = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'courses', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `courses/${id}`);
    }
  };

  const addAssignment = async (assignment: Omit<Assignment, 'id' | 'userId' | 'createdAt'>) => {
    if (!user) return;
    try {
      const newRef = doc(collection(db, 'assignments'));
      const data = {
        ...assignment,
        userId: user.uid,
        createdAt: Date.now()
      };
      const batch = writeBatch(db);
      batch.set(newRef, data);
      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'assignments');
    }
  };

  const toggleAssignment = async (id: string, completed: boolean) => {
    try {
      await updateDoc(doc(db, 'assignments', id), { completed });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `assignments/${id}`);
    }
  };

  const updateAssignment = async (id: string, data: Partial<Assignment>) => {
    try {
      await updateDoc(doc(db, 'assignments', id), data);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `assignments/${id}`);
    }
  };

  const deleteAssignment = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'assignments', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `assignments/${id}`);
    }
  };

  return { 
    courses, 
    assignments, 
    loading,
    addCourse,
    updateCourse,
    deleteCourse,
    addAssignment,
    updateAssignment,
    toggleAssignment,
    deleteAssignment
  };
}
