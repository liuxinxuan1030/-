import { LayoutDashboard, CalendarDays, BookCheck, LogOut, User } from 'lucide-react';
import { auth, logout } from '../lib/firebase';
import { useAuthState } from 'react-firebase-hooks/auth';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface NavbarProps {
  currentView: 'dashboard' | 'schedule' | 'assignments';
  onViewChange: (view: 'dashboard' | 'schedule' | 'assignments') => void;
}

export function Navbar({ currentView, onViewChange }: NavbarProps) {
  const [user] = useAuthState(auth);

  const navItems = [
    { id: 'dashboard', label: '首页', icon: LayoutDashboard },
    { id: 'schedule', label: '课程表', icon: CalendarDays },
    { id: 'assignments', label: '作业', icon: BookCheck },
  ] as const;

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-[60] p-6 pointer-events-none">
      <nav className="max-w-xl mx-auto bg-white/80 backdrop-blur-xl rounded-full border-2 border-art-peach p-2 shadow-2xl shadow-art-peach/20 pointer-events-auto flex items-center justify-around h-16 relative overflow-hidden">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={cn(
              "flex flex-col items-center gap-1 transition-all px-4 relative",
              currentView === item.id 
                ? "text-art-pink opacity-100" 
                : "text-gray-400 opacity-60 hover:opacity-100"
            )}
          >
            <item.icon size={20} strokeWidth={currentView === item.id ? 3 : 2} />
            <span className={cn(
              "text-[10px] font-black uppercase tracking-[0.2em] pb-1 border-b-2 transition-all",
              currentView === item.id ? "border-art-pink opacity-100" : "border-transparent opacity-0"
            )}>
              {item.label}
            </span>
            {currentView === item.id && (
              <motion.div
                layoutId="active-pill"
                className="absolute inset-0 bg-art-pink/5 rounded-2xl -z-10"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
          </button>
        ))}
        
        <div className="absolute right-4 hidden md:flex items-center gap-2 border-l pl-4 border-gray-100">
           <button onClick={logout} className="text-gray-400 hover:text-red-400 transition-colors">
             <LogOut size={18} />
           </button>
           <img 
            src={user?.photoURL || ''} 
            alt="Profile" 
            className="w-8 h-8 rounded-full border-2 border-art-mint shadow-sm"
           />
        </div>
      </nav>
    </footer>
  );
}
