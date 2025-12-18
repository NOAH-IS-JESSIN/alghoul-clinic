import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Affiliations from './components/Affiliations';
import About from './components/About';
import Signature from './components/Signature'; // Import the new component
import Services from './components/Services';
import Results from './components/Results'; // Ensure this is imported
import Process from './components/Process';
import Footer from './components/Footer'; // NEW

function App() {
  return (
    <div className="bg-paper min-h-screen text-walnut selection:bg-gold selection:text-paper font-sans overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Affiliations />
        <About />
        <Signature /> {/* NEW: The Dark Spotlight Section */}
        <Services />
        <Results /> {/* Ensure this is here */}
        <Process /> {/* Adds the Lifestyle Layer */}
      </main>
      <Footer /> {/* Adds the Heavy Anchor */}
    </div>
  );
}

export default App;