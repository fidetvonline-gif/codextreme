/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { TooltipProvider } from '@/components/ui/tooltip';
import { PWAInstaller } from '@/components/PWAInstaller';

// Lazy load pages or import them directly for now
import Home from '@/pages/Home';
import About from '@/pages/About';
import Courses from '@/pages/Courses';
import CourseDetails from '@/pages/CourseDetails';
import Admissions from '@/pages/Admissions';
import Services from '@/pages/Services';
import Events from '@/pages/Events';
import Contact from '@/pages/Contact';
import Portal from '@/pages/Portal';
import Admin from '@/pages/Admin';
import Gallery from '@/pages/Gallery';
import VerifyCertificate from '@/pages/VerifyCertificate';
import FAQ from '@/pages/FAQ';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import TermsOfService from '@/pages/TermsOfService';

export default function App() {
  return (
    <TooltipProvider>
      <Router>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:id" element={<CourseDetails />} />
            <Route path="/admissions" element={<Admissions />} />
            <Route path="/services" element={<Services />} />
            <Route path="/events" element={<Events />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/portal" element={<Portal />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/verify-certificate" element={<VerifyCertificate />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
          </Routes>
        </main>
        <Footer />
        <PWAInstaller />
      </div>
    </Router>
    </TooltipProvider>
  );
}

