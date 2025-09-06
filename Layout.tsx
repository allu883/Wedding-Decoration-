import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import MobileDrawer from './MobileDrawer';
import BottomNav from './BottomNav';
import WhatsAppButton from './WhatsAppButton';

export default function Layout() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen bg-stone-50">
      <MobileDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
      
      {/* Main Content */}
      <main className="pb-20">
        <Outlet />
      </main>
      
      {/* Bottom Navigation */}
      <BottomNav onMenuClick={() => setIsDrawerOpen(true)} />
      
      {/* Floating WhatsApp Button */}
      <WhatsAppButton />
    </div>
  );
}