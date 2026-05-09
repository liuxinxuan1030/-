import { useState, useEffect } from 'react';
import { Course } from '../../types';
import { motion, AnimatePresence } from 'motion/react';
import { X, Clock, MapPin, User, Tag } from 'lucide-react';
import { cn } from '../../lib/utils';

interface CourseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (course: Omit<Course, 'id' | 'userId' | 'createdAt'>) => void;
  onDelete?: (id: string) => void;
  initialData?: Course;
}

const COLORS = [
  { name: 'candy-pink', hex: '#FF8B94' },
  { name: 'candy-mint', hex: '#A8E6CF' },
  { name: 'candy-lavender', hex: '#AA96DA' },
  { name: 'candy-blue', hex: '#A8D8EA' },
  { name: 'candy-orange', hex: '#FFD3B6' },
];

const DAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

export function CourseModal({ isOpen, onClose, onSave, onDelete, initialData }: CourseModalProps) {
  const [name, setName] = useState('');
  const [dayOfWeek, setDayOfWeek] = useState(1);
  const [startTime, setStartTime] = useState('08:00');
  const [endTime, setEndTime] = useState('09:30');
  const [location, setLocation] = useState('');
  const [instructor, setInstructor] = useState('');
  const [color, setColor] = useState('candy-pink');

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setDayOfWeek(initialData.dayOfWeek);
      setStartTime(initialData.startTime);
      setEndTime(initialData.endTime);
      setLocation(initialData.location);
      setInstructor(initialData.instructor || '');
      setColor(initialData.color);
    } else {
      reset();
    }
  }, [initialData, isOpen]);

  const reset = () => {
    setName('');
    setDayOfWeek(1);
    setStartTime('08:00');
    setEndTime('09:30');
    setLocation('');
    setInstructor('');
    setColor('candy-pink');
  };

  const handleSave = () => {
    if (!name || !startTime || !endTime) return;
    onSave({
      name,
      dayOfWeek,
      startTime,
      endTime,
      location,
      instructor,
      color,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#A8D8EA]/20 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 40 }}
            className="relative w-full max-w-lg bg-white rounded-[40px] border-4 border-art-peach shadow-[20px_20px_0px_0px_#FFD3B6] overflow-hidden"
          >
            <div className="flex items-center justify-between p-8 border-b-2 border-dashed border-art-peach/20">
              <h2 className="text-3xl font-serif font-black italic text-gray-800">
                {initialData ? '编辑课程' : '新课程'}
              </h2>
              <button 
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-art-peach/10 flex items-center justify-center text-art-peach hover:bg-art-peach hover:text-white transition-all"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-8 space-y-8 max-h-[70vh] overflow-y-auto">
              {/* Name */}
              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-[0.2em] text-art-peach flex items-center gap-2">
                   课程名称
                </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="例如: 线性代数"
                  className="w-full px-6 py-4 rounded-full border-4 border-art-peach/10 focus:border-art-peach focus:outline-none transition-all font-serif italic text-lg"
                />
              </div>

              {/* Day & Time */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-art-peach">上课时间</label>
                  <select
                    value={dayOfWeek}
                    onChange={(e) => setDayOfWeek(Number(e.target.value))}
                    className="w-full px-6 py-4 rounded-full border-4 border-art-peach/10 focus:border-art-peach focus:outline-none transition-all font-serif bg-white appearance-none"
                  >
                    {DAYS.map((day, i) => (
                      <option key={i} value={i}>{day}</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-[0.2em] text-art-peach">时</label>
                    <input
                      type="time"
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value)}
                      className="w-full px-4 py-4 rounded-full border-4 border-art-peach/10 focus:border-art-peach focus:outline-none transition-all font-serif"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-[0.2em] text-art-peach">至</label>
                    <input
                      type="time"
                      value={endTime}
                      onChange={(e) => setEndTime(e.target.value)}
                      className="w-full px-4 py-4 rounded-full border-4 border-art-peach/10 focus:border-art-peach focus:outline-none transition-all font-serif"
                    />
                  </div>
                </div>
              </div>

              {/* Location & Instructor */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-art-peach">地点</label>
                  <input
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="教学楼"
                    className="w-full px-6 py-4 rounded-full border-4 border-art-peach/10 focus:border-art-peach focus:outline-none transition-all font-serif italic"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-art-peach">讲师</label>
                  <input
                    value={instructor}
                    onChange={(e) => setInstructor(e.target.value)}
                    placeholder="王老师"
                    className="w-full px-6 py-4 rounded-full border-4 border-art-peach/10 focus:border-art-peach focus:outline-none transition-all font-serif italic"
                  />
                </div>
              </div>

              {/* Color */}
              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-[0.2em] text-art-peach">主题偏好</label>
                <div className="flex flex-wrap gap-4">
                  {COLORS.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setColor(c.name)}
                      className={cn(
                        "w-12 h-12 rounded-full border-4 transition-all hover:scale-110 shadow-sm",
                        color === c.name ? "border-gray-800" : "border-white"
                      )}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="p-8 bg-art-peach/5 flex items-center gap-4">
              {initialData && onDelete && (
                <button
                  onClick={() => {
                    onDelete(initialData.id);
                    onClose();
                  }}
                  className="px-8 py-3 rounded-full text-red-500 font-bold uppercase tracking-widest hover:bg-red-50 transition-colors"
                >
                  删除
                </button>
              )}
              <div className="flex-1" />
              <button
                onClick={onClose}
                className="px-8 py-3 rounded-full text-gray-400 font-bold uppercase tracking-widest hover:bg-gray-100 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleSave}
                disabled={!name}
                className="px-10 py-3 rounded-full bg-art-peach text-white font-bold uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-art-peach/30 hover:scale-105 transition-all"
              >
                保存并应用
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
