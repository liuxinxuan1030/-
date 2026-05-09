/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AuthGuard } from './components/AuthGuard';
import { Navbar } from './components/Navbar';
import { Dashboard } from './views/Dashboard';
import { ScheduleView } from './views/ScheduleView';
import { AssignmentsView } from './views/AssignmentsView';
import { Toaster } from 'react-hot-toast';
import { ReminderSystem } from './components/ReminderSystem';

type View = 'dashboard' | 'schedule' | 'assignments';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');

  return (
    <AuthGuard>
      <div className="min-h-screen bg-art-cream selection:bg-art-pink/20">
        <ReminderSystem />
        
        <main className="w-full max-w-7xl mx-auto p-6 md:p-12 pb-32 overflow-x-hidden">
          <div className="max-w-6xl mx-auto">
            {currentView === 'dashboard' && <Dashboard onNavigate={setCurrentView} />}
            {currentView === 'schedule' && <ScheduleView />}
            {currentView === 'assignments' && <AssignmentsView />}
          </div>
        </main>

        <Navbar currentView={currentView} onViewChange={setCurrentView} />

        <Toaster 
          position="top-center"
          toastOptions={{
            duration: 4000,
            style: {
              borderRadius: '2rem',
              border: '2px solid #FF8B94',
              background: '#fff',
              color: '#4A4A4A',
              fontWeight: 'bold',
              fontFamily: 'Fredoka, sans-serif'
            },
          }}
        />
      </div>
    </AuthGuard>
  );
}

