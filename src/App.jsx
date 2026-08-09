import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BatikCatalog from './components/BatikCatalog';
import LawangSewuVenue from './components/LawangSewuVenue';
import ScheduleSection from './components/ScheduleSection';
import BatikQuiz from './components/BatikQuiz';
import TicketModal from './components/TicketModal';
import Footer from './components/Footer';

export default function App() {
  const [ticketModalOpen, setTicketModalOpen] = useState(false);
  const [selectedTicketPackage, setSelectedTicketPackage] = useState(null);

  const handleOpenTicketModal = (packageId = null) => {
    setSelectedTicketPackage(packageId);
    setTicketModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950">
      
      {/* Navigation Bar */}
      <Navbar onOpenTicketModal={handleOpenTicketModal} />

      {/* Main Content Sections */}
      <main>
        <Hero onOpenTicketModal={handleOpenTicketModal} />
        <BatikCatalog />
        <LawangSewuVenue onOpenTicketModal={handleOpenTicketModal} />
        <ScheduleSection />
        <BatikQuiz onOpenTicketModal={handleOpenTicketModal} />
      </main>

      {/* Ticket Modal */}
      <TicketModal
        isOpen={ticketModalOpen}
        onClose={() => setTicketModalOpen(false)}
        initialPackageId={selectedTicketPackage}
      />

      {/* Footer */}
      <Footer onOpenTicketModal={handleOpenTicketModal} />
    </div>
  );
}
