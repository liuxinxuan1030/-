import { useData } from '../hooks/useData';
import { CourseCard } from '../components/CourseCard';
import { AssignmentItem } from '../components/AssignmentItem';
import { format, isToday, isFuture, addDays, startOfDay, endOfDay } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { motion } from 'motion/react';
import { Coffee, Sparkles, Plus, ChevronRight, BookOpen } from 'lucide-react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../lib/firebase';
import { useMemo } from 'react';

export function Dashboard({ onNavigate }: { onNavigate: (view: 'dashboard' | 'schedule' | 'assignments') => void }) {
  const { courses, assignments, toggleAssignment } = useData();
  const [user] = useAuthState(auth);
  
  const today = new Date();
  const todayDayOfWeek = today.getDay(); // 0 is Sunday, 1 is Monday...
  
  const todayCourses = useMemo(() => {
    return courses
      .filter(c => c.dayOfWeek === todayDayOfWeek)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
  }, [courses, todayDayOfWeek]);

  const upcomingAssignments = useMemo(() => {
    return assignments
      .filter(a => !a.completed && isFuture(a.deadline))
      .slice(0, 4);
  }, [assignments]);

  const nextCourse = useMemo(() => {
    const now = format(today, 'HH:mm');
    return todayCourses.find(c => c.startTime > now);
  }, [todayCourses]);

  return (
    <div className="space-y-12 pb-10">
      {/* Header Section */}
      <header className="flex flex-col md:flex-row justify-between items-end gap-6">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-1"
        >
          <h1 className="text-6xl font-serif font-black tracking-tighter text-art-pink">
            你好, {user?.displayName?.split(' ')[0]}
          </h1>
          <p className="text-lg font-medium opacity-60 italic uppercase tracking-widest px-1">
            {format(today, 'EEEE • MMMM do', { locale: zhCN })}
          </p>
        </motion.div>

        <div className="flex flex-col items-end">
          <div className="text-5xl font-serif italic text-art-blue">
            {format(today, 'EEEE', { locale: zhCN })}
          </div>
          <div className="text-xl font-bold text-art-peach">
            {format(today, 'yyyy年 MM月 dd日')}
          </div>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-8">
        {/* Left Column: Schedule (Artistic Grid) */}
        <div className="col-span-12 lg:col-span-8 flex flex-col space-y-8">
          <div className="bg-white rounded-[40px] border-4 border-art-peach p-8 shadow-[12px_12px_0px_0px_#FFD3B6] flex-1">
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-3xl font-serif font-bold underline decoration-art-mint decoration-4 underline-offset-8">
                今天课程
              </h2>
              <button 
                onClick={() => onNavigate('schedule')}
                className="bg-art-mint px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider text-white shadow-sm hover:scale-105 transition-transform"
              >
                查看课表 +
              </button>
            </div>

            {todayCourses.length > 0 ? (
              <div className="space-y-6">
                {todayCourses.map((course, index) => (
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <CourseCard course={course} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center p-12 text-center">
                <Coffee size={48} className="text-art-peach mb-4" />
                <p className="font-serif italic text-xl opacity-40">今天没有任何课程...</p>
              </div>
            )}
          </div>

          {nextCourse && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-8 rounded-[40px] border-4 border-art-blue bg-white shadow-[12px_12px_0px_0px_#A8D8EA] flex flex-col md:flex-row items-center justify-between gap-6"
            >
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-art-blue">即将开始</p>
                <h3 className="text-3xl font-serif font-bold text-gray-800">{nextCourse.name}</h3>
                <div className="flex items-center gap-4 text-sm font-medium opacity-60">
                  <span>{nextCourse.startTime} - {nextCourse.endTime}</span>
                  {nextCourse.location && <span>• {nextCourse.location}</span>}
                </div>
              </div>
              <button className="bg-art-blue px-8 py-3 rounded-full text-white font-bold uppercase tracking-wider shadow-sm hover:scale-105 transition-transform">
                上课去 🚀
              </button>
            </motion.div>
          )}
        </div>

        {/* Right Column: Deadlines & Homework (Asymmetrical Column) */}
        <div className="col-span-12 lg:col-span-4 flex flex-col space-y-8">
          
          {/* Deadline Box */}
          <motion.div 
            initial={{ opacity: 0, rotate: 0 }}
            animate={{ opacity: 1, rotate: 2 }}
            className="bg-art-purple rounded-[40px] p-8 text-white shadow-xl flex flex-col gap-6"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-2xl">🔔</div>
              <h2 className="text-2xl font-bold uppercase tracking-tight font-serif italic">即将 DDL</h2>
            </div>
            
            {upcomingAssignments.length > 0 ? (
              <div className="space-y-6">
                {upcomingAssignments.map((a) => (
                  <div key={a.id} className="border-l-2 border-white/40 pl-4 py-1">
                    <p className="text-xs font-bold opacity-80 uppercase">
                      {format(a.deadline, 'MMM do HH:mm')}
                    </p>
                    <p className="text-xl font-serif">{a.title}</p>
                    {a.priority === 'high' && (
                      <span className="inline-block mt-2 px-2 py-0.5 bg-red-400 text-[10px] font-bold rounded">紧急</span>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="font-serif italic opacity-70">暂时没有紧迫的作业~</p>
            )}
          </motion.div>

          {/* Homework Log Sticky Note */}
          <motion.div 
            initial={{ opacity: 0, rotate: 0 }}
            animate={{ opacity: 1, rotate: -1 }}
            className="bg-art-yellow rounded-[40px] border-b-[8px] border-[#FFDE7D] p-8 flex-1 shadow-md shadow-[#FFDE7D]/20 min-h-[300px]"
          >
            <div className="flex justify-between items-start mb-6">
              <h2 className="text-2xl font-serif font-black text-[#887722]">作业日志 📔</h2>
              <button 
                onClick={() => onNavigate('assignments')}
                className="text-[#887722] hover:scale-110 transition-transform"
              >
                <Plus size={24} />
              </button>
            </div>
            
            {assignments.length > 0 ? (
              <ul className="space-y-4">
                {assignments.slice(0, 6).map((a) => (
                  <li key={a.id} className="flex items-start gap-3 group">
                    <button 
                      onClick={() => toggleAssignment(a.id, !a.completed)}
                      className={cn(
                        "mt-1 w-5 h-5 border-2 border-[#887722] rounded-md transition-colors",
                        a.completed ? "bg-[#887722]" : "bg-transparent hover:bg-[#887722]/10"
                      )}
                    />
                    <p className={cn(
                      "text-sm font-medium text-[#887722] leading-tight",
                      a.completed && "line-through opacity-40"
                    )}>
                      {a.title}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-[#887722] font-serif italic opacity-60">没有任何记录...</p>
            )}
          </motion.div>

        </div>
      </div>
    </div>
  );
}
