import { Assignment } from '../types';
import { motion } from 'motion/react';
import { CheckCircle2, Circle, AlertCircle, Calendar } from 'lucide-react';
import { cn } from '../lib/utils';
import { format, isPast, isToday } from 'date-fns';
import { zhCN } from 'date-fns/locale';

export function AssignmentItem({ 
  assignment, 
  onToggle, 
  onClick 
}: { 
  assignment: Assignment; 
  onToggle: (e: React.MouseEvent) => void;
  onClick: () => void;
}) {
  const isOverdue = !assignment.completed && isPast(assignment.deadline) && !isToday(assignment.deadline);
  
  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      onClick={onClick}
      className={cn(
        "flex items-center gap-4 p-4 transition-all cursor-pointer group",
        assignment.completed ? "opacity-40" : "opacity-100"
      )}
    >
      <button 
        onClick={onToggle}
        className={cn(
          "shrink-0 w-6 h-6 border-2 border-art-pink rounded-lg transition-all flex items-center justify-center",
          assignment.completed ? "bg-art-pink text-white" : "bg-transparent text-transparent"
        )}
      >
        <CheckCircle2 size={16} />
      </button>

      <div className="flex-1 min-w-0 border-b border-[#EEEEEE] pb-3">
        <h4 className={cn(
          "font-serif font-bold text-lg text-gray-800 truncate transition-all",
          assignment.completed && "line-through"
        )}>
          {assignment.title}
        </h4>
        <div className="flex items-center gap-3 mt-1">
          <div className={cn(
            "flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest",
            isOverdue && !assignment.completed ? "text-red-500" : "text-gray-400"
          )}>
            <Calendar size={12} />
            <span>{format(assignment.deadline, 'MM/dd HH:mm')}</span>
          </div>
          {assignment.priority === 'high' && (
            <span className="text-[10px] font-black text-white bg-red-400 px-2 py-0.5 rounded-full uppercase tracking-tighter">重要</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
