import { useEffect, useRef } from 'react';
import { useData } from '../hooks/useData';
import { format, differenceInMinutes, parse, isToday, isFuture } from 'date-fns';
import { toast } from 'react-hot-toast';

export function ReminderSystem() {
  const { courses, assignments } = useData();
  const notifiedEvents = useRef<Set<string>>(new Set());

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const nowTimeStr = format(now, 'HH:mm');
      const todayDay = now.getDay();

      // Course Reminders
      courses.forEach(course => {
        if (course.dayOfWeek === todayDay) {
          const courseStartTime = parse(course.startTime, 'HH:mm', new Date());
          const diff = differenceInMinutes(courseStartTime, now);
          
          const eventId = `course-${course.id}-${format(now, 'yyyy-MM-dd')}`;
          
          // Remind 10 minutes before class
          if (diff > 0 && diff <= 10 && !notifiedEvents.current.has(eventId)) {
            toast(`课程提醒: ${course.name} 将在 ${diff} 分钟后开始!`, {
              icon: '⏰',
              style: { borderRadius: '1rem', background: '#FFB7B2', color: '#fff' }
            });
            notifiedEvents.current.add(eventId);
          }
        }
      });

      // Assignment Reminders
      assignments.forEach(assignment => {
        if (!assignment.completed) {
          const diffHours = (assignment.deadline - now.getTime()) / (1000 * 60 * 60);
          const eventId = `assignment-${assignment.id}`;

          // Remind 24 hours before ddl
          if (diffHours > 0 && diffHours <= 24 && !notifiedEvents.current.has(eventId)) {
            toast(`DDL 提醒: ${assignment.title} 还有不到 24 小时截止!`, {
              icon: '🚨',
              style: { borderRadius: '1rem', background: '#D1BBFF', color: '#fff' }
            });
            notifiedEvents.current.add(eventId);
          }
        }
      });

    }, 30000); // Check every 30 seconds

    return () => clearInterval(interval);
  }, [courses, assignments]);

  return null;
}
