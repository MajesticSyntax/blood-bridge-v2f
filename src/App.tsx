import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { RightSidebar } from './components/RightSidebar';
import { Dashboard } from './pages/Dashboard';
import { Communities } from './pages/Communities';
import { CreateRequestModal } from './components/CreateRequestModal';
import { AppProvider } from './context/AppContext';

function Layout() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans overflow-hidden p-6 gap-6">
      <Sidebar onOpenRequestModal={() => setIsModalOpen(true)} />
      
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        <Topbar onOpenRequestModal={() => setIsModalOpen(true)} />
        
        <div className="flex-1 overflow-y-auto mt-6 no-scrollbar">
          <Routes>
            <Route path="/" element={<Dashboard onOpenRequestModal={() => setIsModalOpen(true)} />} />
            <Route path="/communities" element={<Communities />} />
            {/* Fallback for other routes for MVP */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>

      <RightSidebar />

      {isModalOpen && (
        <CreateRequestModal onClose={() => setIsModalOpen(false)} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    </AppProvider>
  );
}
