import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Navbar />
      
      {/* Main Content Area */}
      <main className="flex-grow w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={
            <div className="text-center mt-20 text-gray-600 dark:text-gray-300">
              404 - Page Not Found
            </div>
          } />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;