import React from 'react';
import CountryMap from './components/CountryMap';

const App: React.FC = () => {
  return (
    <main className="relative h-screen w-screen bg-blue-50 text-gray-800">
      <header className="absolute top-0 left-0 z-[1000] w-full p-3 bg-white bg-opacity-75 backdrop-blur-sm shadow-md">
        <h1 className="text-xl md:text-3xl font-bold text-center text-blue-600">World Map Adventure!</h1>
        <p className="text-center text-gray-600 text-sm md:text-base">Let's explore the world! Hover or tap on a country.</p>
      </header>
      <CountryMap />
    </main>
  );
};

export default App;