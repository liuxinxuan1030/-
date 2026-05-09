import { useState } from 'react';
import { useData } from '../hooks/useData';
import { CourseModal } from '../components/modals/CourseModal';
import { Course } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, ChevronLeft, ChevronRight, MapPin, User, Clock } from 'lucide-react';
import { cn } from '../lib/utils';
import { format, startOfWeek, addDays, isSameDay } from 'date-fns';
import { zhCN } from 'date-fns/locale';

const DAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
const HOURS = Array.from({ length: 15 }, (_, i) => i + 8); // 8:00 to 22:00

export function ScheduleView() {
  const { courses, addCourse, updateCourse, deleteCourse, loading } = useData();
  const [selectedCourse, setSelectedCourse] = useState<Course | undefined>();
  const [modalOpen, setModalOpen] = useState(false);
  const [isMobileGrid, setIsMobileGrid] = useState(true);

  const handleAddClick = () => {
    setSelectedCourse(undefined);
    setModalOpen(true);
  };

  const handleCourseClick = (course: Course) => {
    setSelectedCourse(course);
    setModalOpen(true);
  };

  const handleSave = (data: Omit<Course, 'id' | 'userId' | 'createdAt'>) => {
    if (selectedCourse) {
      updateCourse(selectedCourse.id, data);
    } else {
      addCourse(data);
    }
  };

  return (
    <div className="space-y-12 pb-10">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b-4 border-art-peach">
        <div className="space-y-1">
          <h1 className="text-6xl font-serif font-black tracking-tighter text-art-pink italic">课程表</h1>
          <p className="text-lg font-medium opacity-40 uppercase tracking-[0.3em]">Week Schedule</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex p-1.5 bg-white/50 backdrop-blur-sm rounded-full border-2 border-art-peach shadow-sm">
            <button 
              onClick={() => setIsMobileGrid(true)}
              className={cn(
                "px-6 py-2 rounded-full text-xs font-bold transition-all uppercase tracking-widest",
                isMobileGrid ? "bg-art-peach text-white shadow-md shadow-art-peach/20" : "text-gray-400 hover:text-gray-600"
              )}
            >
              列表
            </button>
            <button 
              onClick={() => setIsMobileGrid(false)}
              className={cn(
                "px-6 py-2 rounded-full text-xs font-bold transition-all uppercase tracking-widest",
                !isMobileGrid ? "bg-art-peach text-white shadow-md shadow-art-peach/20" : "text-gray-400 hover:text-gray-600"
              )}
            >
              网格
            </button>
          </div>
          <button 
            onClick={handleAddClick}
            className="flex items-center gap-2 px-8 py-3 rounded-full bg-art-pink text-white font-bold uppercase tracking-widest shadow-lg shadow-art-pink/30 hover:scale-105 transition-all"
          >
            <Plus size={20} strokeWidth={3} />
            <span>添加项目</span>
          </button>
        </div>
      </header>

      {/* Schedule Body */}
      {isMobileGrid ? (
        <div className="space-y-16">
          {DAYS.map((dayName, dayIndex) => {
            const dayCourses = courses
              .filter(c => c.dayOfWeek === dayIndex)
              .sort((a, b) => a.startTime.localeCompare(b.startTime));
            
            if (dayCourses.length === 0) return null;

            return (
              <section key={dayIndex} className="space-y-6">
                <div className="flex items-baseline gap-4">
                  <h2 className="text-4xl font-serif font-black text-art-blue italic">{dayName}</h2>
                  <div className="h-1 flex-1 bg-art-blue/10 rounded-full" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {dayCourses.map((course) => (
                    <CourseCard key={course.id} course={course} onClick={() => handleCourseClick(course)} />
                  ))}
                </div>
              </section>
            );
          })}
          
          {courses.length === 0 && !loading && (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-32 h-32 bg-white rounded-[40px] border-4 border-art-purple shadow-[12px_12px_0px_0px_#AA96DA] flex items-center justify-center text-5xl mb-8">
                📅
              </div>
              <h3 className="text-3xl font-serif font-bold text-gray-800">还没有课程安排</h3>
              <p className="text-gray-400 mt-4 max-w-sm italic">点击上方的按钮，开启你的艺术学习之旅吧。每一天都是新的可能！</p>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white rounded-[40px] border-4 border-art-peach shadow-[16px_16px_0px_0px_#FFD3B6] overflow-hidden overflow-x-auto">
          <div className="min-w-[900px] p-8">
            <div className="grid grid-cols-[100px_repeat(7,1fr)] border-b-2 border-art-peach/20 mb-4 pb-2">
              <div className="p-4" />
              {DAYS.map((day, i) => (
                <div key={i} className="p-4 text-center text-xs font-black uppercase tracking-[0.2em] text-art-peach">
                  {day}
                </div>
              ))}
            </div>

            <div className="relative">
              {HOURS.map((hour) => (
                <div key={hour} className="grid grid-cols-[100px_repeat(7,1fr)] h-24">
                  <div className="p-4 text-right border-r-2 border-art-peach/10 relative">
                    <span className="absolute -top-3 right-4 text-[10px] font-bold text-art-peach/40">{hour}:00</span>
                  </div>
                  {DAYS.map((_, dayIndex) => (
                    <div key={dayIndex} className="border-r border-b border-art-peach/5 relative group hover:bg-art-peach/5 transition-colors">
                      {courses
                        .filter(c => c.dayOfWeek === dayIndex && parseInt(c.startTime.split(':')[0]) === hour)
                        .map(course => (
                          <div 
                            key={course.id}
                            onClick={() => handleCourseClick(course)}
                            className={cn(
                              "absolute inset-1.5 rounded-2xl p-3 cursor-pointer shadow-md text-xs transition-all hover:scale-[1.05] z-10 border-2 font-medium flex flex-col justify-center",
                              course.color === 'candy-pink' && "bg-art-pink text-white border-white/20",
                              course.color === 'candy-mint' && "bg-art-mint text-white border-white/20",
                              course.color === 'candy-lavender' && "bg-art-purple text-white border-white/20",
                              course.color === 'candy-blue' && "bg-art-blue text-white border-white/20",
                              course.color === 'candy-orange' && "bg-art-peach text-white border-white/20",
                              !course.color && "bg-white border-art-blue text-art-blue"
                            )}
                          >
                            <p className="font-serif font-bold text-[14px] leading-tight">{course.name}</p>
                            <p className="opacity-70 mt-1 font-bold tracking-tighter">{course.startTime}</p>
                          </div>
                      ))}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <CourseModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        onDelete={deleteCourse}
        initialData={selectedCourse}
      />
    </div>
  );
}
