/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BookingForm from './components/BookingForm';
import Services from './components/Services';
import Fleet from './components/Fleet';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import FloatingContact from './components/FloatingContact';
import BookingPopup from './components/BookingPopup';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 selection:bg-gold-500 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <BookingForm />
        <Services />
        <Fleet />
        <Testimonials />
      </main>
      <Footer />
      <Chatbot />
      <FloatingContact />
      <BookingPopup />
    </div>
  );
}
