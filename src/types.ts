export interface Course {
  id: string;
  userId: string;
  name: string;
  dayOfWeek: number; // 0-6
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  location: string;
  instructor?: string;
  color: string;
  createdAt: number;
}

export interface Assignment {
  id: string;
  userId: string;
  courseId: string;
  title: string;
  deadline: number; // timestamp
  description: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  createdAt: number;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  createdAt: number;
}
