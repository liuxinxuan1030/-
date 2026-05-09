import { useState, useMemo } from 'react';
import { useData } from '../hooks/useData';
import { AssignmentItem } from '../components/AssignmentItem';
import { AssignmentModal } from '../components/modals/AssignmentModal';
import { Assignment } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Search, Filter, BookCheck, ClipboardList, CheckCircle } from 'lucide-react';
import { cn } from '../lib/utils';

export function AssignmentsView() {
  const { assignments, addAssignment, updateAssignment, toggleAssignment, deleteAssignment, loading } = useData();
  const [filter, setFilter] = useState<'all' | 'todo' | 'done'>('todo');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | undefined>();
  const [modalOpen, setModalOpen] = useState(false);

  const filteredAssignments = useMemo(() => {
    return assignments.filter(a => {
      const matchesFilter = filter === 'all' || (filter === 'todo' ? !a.completed : a.completed);
      const matchesSearch = a.title.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [assignments, filter, searchTerm]);

  const stats = useMemo(() => {
    const todo = assignments.filter(a => !a.completed).length;
    const done = assignments.filter(a => a.completed).length;
    return { todo, done };
  }, [assignments]);

  const handleAddClick = () => {
    setSelectedAssignment(undefined);
    setModalOpen(true);
  };

  const handleItemClick = (assignment: Assignment) => {
    setSelectedAssignment(assignment);
    setModalOpen(true);
  };

  const handleSave = (data: Omit<Assignment, 'id' | 'userId' | 'createdAt'>) => {
    if (selectedAssignment) {
      // For simplicity, update uses delete + add if we don't have separate updateAssignments hook
      // But we have hooks! (well need to update useData actually)
      // For now let's assume we update the assignment in useData
      // I'll update useData to include updateAssignment
    } else {
      addAssignment(data);
    }
  };

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto pb-10">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b-4 border-art-peach">
        <div className="space-y-1">
          <h1 className="text-6xl font-serif font-black tracking-tighter text-art-pink italic">作业管理</h1>
          <p className="text-lg font-medium opacity-40 uppercase tracking-[0.2em]">
            已完成 <span className="text-art-pink font-black">{stats.done}</span> • 剩余 <span className="text-art-blue font-black">{stats.todo}</span>
          </p>
        </div>
        <button 
          onClick={handleAddClick}
          className="flex items-center gap-2 px-8 py-3 rounded-full bg-art-pink text-white font-bold uppercase tracking-widest shadow-lg shadow-art-pink/30 hover:scale-105 transition-all"
        >
          <Plus size={20} strokeWidth={3} />
          <span>布置新任务</span>
        </button>
      </header>

      {/* Stats Section (Artistic Box) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="md:col-span-2 p-8 rounded-[40px] border-4 border-art-peach bg-white shadow-[12px_12px_0px_0px_#FFD3B6] flex items-center justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-widest text-art-peach mb-1">正在进行</p>
            <p className="text-5xl font-serif font-black text-gray-800">{stats.todo}</p>
          </div>
          <div className="w-16 h-16 rounded-[20px] bg-art-peach/10 flex items-center justify-center text-art-peach text-3xl">📝</div>
        </div>
        <div className="md:col-span-2 p-8 rounded-[40px] border-4 border-art-blue bg-white shadow-[12px_12px_0px_0px_#A8D8EA] flex items-center justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-widest text-art-blue mb-1">大功告成</p>
            <p className="text-5xl font-serif font-black text-gray-800">{stats.done}</p>
          </div>
          <div className="w-16 h-16 rounded-[20px] bg-art-blue/10 flex items-center justify-center text-art-blue text-3xl">🎉</div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-6">
        <div className="relative flex-1 group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-art-peach/40 group-focus-within:text-art-peach transition-colors" size={20} />
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="寻找特定的作业..."
            className="w-full pl-14 pr-6 py-4 rounded-full bg-white border-4 border-art-peach/20 focus:border-art-peach focus:outline-none transition-all shadow-sm font-serif italic text-lg"
          />
        </div>
        <div className="p-1.5 bg-white/50 backdrop-blur-sm rounded-full border-2 border-art-peach flex">
          {(['todo', 'done', 'all'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "px-8 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all",
                filter === f ? "bg-art-peach text-white shadow-md shadow-art-peach/20" : "text-gray-400 hover:text-gray-600"
              )}
            >
              {f === 'todo' ? '等会' : f === 'done' ? '好了' : '全部'}
            </button>
          ))}
        </div>
      </div>

      {/* List (Stick Note Style Grouping) */}
      <div className="bg-white rounded-[40px] border-4 border-art-purple p-8 shadow-[12px_12px_0px_0px_#AA96DA]">
        {filteredAssignments.length > 0 ? (
          <div className="space-y-2">
            <AnimatePresence mode="popLayout">
              {filteredAssignments.map((assignment) => (
                <motion.div
                  key={assignment.id}
                  layout
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                >
                  <AssignmentItem
                    assignment={assignment}
                    onToggle={(e) => {
                      e.stopPropagation();
                      toggleAssignment(assignment.id, !assignment.completed);
                    }}
                    onClick={() => handleItemClick(assignment)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="py-24 text-center">
            <div className="text-6xl mb-6">🏜️</div>
            <p className="text-gray-400 font-serif italic text-xl">这里空空如也，快去休息或者布置点新任务吧~</p>
          </div>
        )}
      </div>

      <AssignmentModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={(data) => {
          if (selectedAssignment) {
            updateAssignment(selectedAssignment.id, data);
          } else {
            addAssignment(data);
          }
        }}
        onDelete={deleteAssignment}
        initialData={selectedAssignment}
      />
    </div>
  );
}
