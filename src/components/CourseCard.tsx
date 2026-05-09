import { Course } from '../types';
import { motion } from 'motion/react';
import { MapPin, User, Clock } from 'lucide-react';
import { cn } from '../lib/utils';

export function CourseCard({ course, onClick }: { course: Course; onClick?: () => void }) {
  const colorMap: Record<string, string> = {
    'candy-pink': 'hover:border-art-pink border-transparent',
    'candy-mint': 'hover:border-art-mint border-transparent',
    'candy-lavender': 'hover:border-art-purple border-transparent',
    'candy-blue': 'hover:border-art-blue border-transparent',
    'candy-orange': 'hover:border-art-peach border-transparent',
  };

  const indicatorMap: Record<string, string> = {
    'candy-pink': 'bg-art-pink',
    'candy-mint': 'bg-art-mint',
    'candy-lavender': 'bg-art-purple',
    'candy-blue': 'bg-art-blue',
    'candy-orange': 'bg-art-peach',
  };

  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      onClick={onClick}
      className={cn(
        "flex items-center p-5 bg-[#F9F9F9] rounded-[30px] border-2 transition-all cursor-pointer",
        colorMap[course.color] || "border-transparent"
      )}
    >
      <div className="w-24 text-center border-r-2 border-[#EEEEEE] mr-6 pr-4">
        <p className="text-[10px] font-bold opacity-40 uppercase tracking-widest">{course.startTime.split(':')[0]}</p>
        <p className="text-xl font-serif italic text-gray-700">{course.startTime}</p>
      </div>
      
      <div className="flex-1 min-w-0">
        <h3 className="text-xl font-bold font-serif text-gray-800 truncate">{course.name}</h3>
        <p className="text-xs opacity-60 uppercase font-bold tracking-wider mt-0.5">
          {course.location || '线上'} • {course.instructor || '自习'}
        </p>
      </div>

      <div className={cn(
        "w-2 h-10 rounded-full ml-4",
        indicatorMap[course.color] || "bg-gray-200"
      )} />
    </motion.div>
  );
}
