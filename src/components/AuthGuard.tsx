import { ReactNode } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth, loginWithGoogle } from '../lib/firebase';
import { motion } from 'motion/react';
import { GraduationCap, Heart } from 'lucide-react';

export function AuthGuard({ children }: { children: ReactNode }) {
  const [user, loading] = useAuthState(auth);

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-art-cream">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="text-5xl"
        >
          🎨
        </motion.div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center bg-art-cream p-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full space-y-8 rounded-[50px] bg-white p-12 border-4 border-art-peach shadow-[20px_20px_0px_0px_#FFD3B6]"
        >
          <div className="flex justify-center">
            <div className="w-24 h-24 rounded-[30px] bg-art-pink/10 flex items-center justify-center text-5xl">
              🍭
            </div>
          </div>
          <div className="space-y-2">
            <h1 className="text-5xl font-serif font-black italic tracking-tighter text-art-pink">糖果课程表</h1>
            <p className="text-art-peach font-bold uppercase tracking-[0.2em] text-xs">Candy Schedule App</p>
          </div>
          <p className="text-gray-500 font-medium italic">
            让学习也变得艺术起来！<br />
            记录课程、管理任务，每一份作业都是一件艺术品。
          </p>
          <button
            onClick={loginWithGoogle}
            className="w-full rounded-full bg-art-pink py-4 font-black text-white uppercase tracking-widest shadow-lg shadow-art-pink/20 transition-all hover:scale-105 active:scale-95"
          >
            开启艺术之旅
          </button>
        </motion.div>
      </div>
    );
  }

  return <>{children}</>;
}
