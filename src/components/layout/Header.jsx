import { useState } from 'react';
import AnnouncementBar from './AnnouncementBar';
import Navbar from './Navbar';
import MobileNavigation from '@/components/navigation/MobileNavigation';

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-40 border-b border-gold/30 bg-gradient-to-r from-maroon-dark via-maroon to-maroon-dark shadow-card">
        <Navbar onMenu={() => setOpen(true)} />
      </header>
      <MobileNavigation open={open} onClose={() => setOpen(false)} />
    </>
  );
}
