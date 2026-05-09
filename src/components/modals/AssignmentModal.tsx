import { useState, useEffect } from 'react';
import { Assignment, Course } from '../../types';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, BookOpen, AlertTriangle, Type } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useData } from '../../hooks/useData';

interface AssignmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (assignment: Omit<Assignment, 'id' | 'userId' | 'createdAt'>) => void;
  onDelete?: (id: string) => void;
  initialData?: Assignment;
}

export function AssignmentModal({ isOpen, onClose, onSave, onDelete, initialData }: AssignmentModalProps) {
  const { courses } = useData();
  const [title, setTitle] = useState('');
  const [courseId, setCourseId] = useState('');
  const [deadlineDate, setDeadlineDate] = useState('');
  const [deadlineTime, setDeadlineTime] = useState('23:59');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setCourseId(initialData.courseId);
      const d = new Date(initialData.deadline);
      setDeadlineDate(d.toISOString().split('T')[0]);
      setDeadlineTime(`${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`);
      setDescription(initialData.description || '');
      setPriority(initialData.priority);
    } else {
      reset();
    }
  }, [initialData, isOpen]);

  const reset = () => {
    setTitle('');
    setCourseId(courses[0]?.id || '');
    setDeadlineDate(new Date().toISOString().split('T')[0]);
    setDeadlineTime('23:59');
    setDescription('');
    setPriority('medium');
  };

  const handleSave = () => {
    if (!title || !courseId || !deadlineDate) return;
    const deadlineStr = `${deadlineDate}T${deadlineTime}`;
    const deadline = new Date(deadlineStr).getTime();
    
    onSave({
      title,
      courseId,
      deadline,
      description,
      priority,
      completed: initialData?.completed || false,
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
            className="absolute inset-0 bg-[#AA96DA]/20 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 40 }}
            className="relative w-full max-w-lg bg-white rounded-[40px] border-4 border-art-purple shadow-[20px_20px_0px_0px_#AA96DA] overflow-hidden"
          >
            <div className="flex items-center justify-between p-8 border-b-2 border-dashed border-art-purple/20">
              <h2 className="text-3xl font-serif font-black italic text-gray-800">
                {initialData ? '修改作业' : '新任务'}
              </h2>
              <button 
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-art-purple/10 flex items-center justify-center text-art-purple hover:bg-art-purple hover:text-white transition-all"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-8 space-y-8 max-h-[70vh] overflow-y-auto">
              {/* Title */}
              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-[0.2em] text-art-purple">作业内容</label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="例如: 完成课后习题 P42"
                  className="w-full px-6 py-4 rounded-full border-4 border-art-purple/10 focus:border-art-purple focus:outline-none transition-all font-serif italic text-lg"
                />
              </div>

              {/* Course Selector */}
              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-[0.2em] text-art-purple">所属课程</label>
                <select
                  value={courseId}
                  onChange={(e) => setCourseId(e.target.value)}
                  className="w-full px-6 py-4 rounded-full border-4 border-art-purple/10 focus:border-art-purple focus:outline-none transition-all font-serif bg-white appearance-none"
                >
                  <option value="" disabled>选择课程</option>
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              {/* Deadline */}
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-art-purple">截止日期</label>
                  <input
                    type="date"
                    value={deadlineDate}
                    onChange={(e) => setDeadlineDate(e.target.value)}
                    className="w-full px-6 py-4 rounded-full border-4 border-art-purple/10 focus:border-art-purple focus:outline-none transition-all font-serif"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-art-purple">具体时间</label>
                  <input
                    type="time"
                    value={deadlineTime}
                    onChange={(e) => setDeadlineTime(e.target.value)}
                    className="w-full px-6 py-4 rounded-full border-4 border-art-purple/10 focus:border-art-purple focus:outline-none transition-all font-serif"
                  />
                </div>
              </div>

              {/* Priority */}
              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-[0.2em] text-art-purple">优先级</label>
                <div className="flex gap-3">
                  {(['low', 'medium', 'high'] as const).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPriority(p)}
                      className={cn(
                        "flex-1 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all border-4",
                        priority === p 
                          ? (p === 'high' ? "bg-red-400 border-red-400 text-white" : 
                             p === 'medium' ? "bg-art-peach border-art-peach text-white" : 
                             "bg-art-mint border-art-mint text-white")
                          : "border-art-purple/10 text-art-purple/40 hover:border-art-purple/30"
                      )}
                    >
                      {p === 'high' ? '紧急' : p === 'medium' ? '中等' : '普通'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-[0.2em] text-art-purple">备注 (可选)</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="添加更多细节..."
                  rows={3}
                  className="w-full px-6 py-4 rounded-[30px] border-4 border-art-purple/10 focus:border-art-purple focus:outline-none transition-all font-serif italic text-base resize-none"
                />
              </div>
            </div>

            <div className="p-8 bg-art-purple/5 flex items-center gap-4">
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
              <button onClick={onClose} className="px-8 py-3 rounded-full text-gray-400 font-bold uppercase tracking-widest hover:bg-gray-100 transition-colors">
                取消
              </button>
              <button
                onClick={handleSave}
                disabled={!title || !courseId}
                className="px-10 py-3 rounded-full bg-art-purple text-white font-bold uppercase tracking-widest disabled:opacity-50 shadow-lg shadow-art-purple/30 hover:scale-105 transition-all"
              >
                保存任务
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
