
import React, { useState } from 'react';
import ProduceForm from './components/ProduceForm';
import ProduceList from './components/ProduceList';
import { ProduceItem } from './types';
import { LeafIcon } from './components/Icons';

const App: React.FC = () => {
  const [produceItems, setProduceItems] = useState<ProduceItem[]>([]);

  const handleAddItem = (newItem: Omit<ProduceItem, 'id' | 'timestamp'>) => {
    const itemWithId: ProduceItem = {
      ...newItem,
      id: Date.now(),
      timestamp: new Date(),
    };
    setProduceItems(prevItems => [itemWithId, ...prevItems]);
  };

  return (
    <div className="min-h-screen bg-green-50/50">
      <header className="bg-white shadow-md sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <LeafIcon className="w-8 h-8 text-green-600" />
              <h1 className="text-2xl md:text-3xl font-bold text-green-800 tracking-tight">
                Mercado de Excedentes Agrícolas
              </h1>
            </div>
            <p className="hidden md:block text-sm text-gray-500">Conectando la cosecha con la comunidad</p>
        </div>
      </header>

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <ProduceForm onAddItem={handleAddItem} />
        
        <div className="border-t-2 border-green-200 pt-8 mt-12">
            <h2 className="text-3xl font-bold text-center text-green-800 mb-8">Historial de Cosechas</h2>
            <ProduceList items={produceItems} />
        </div>
      </main>

       <footer className="bg-white mt-16 border-t">
            <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-gray-500 text-sm">
                <p>&copy; {new Date().getFullYear()} Mercado de Excedentes Agrícolas. Una forma de evitar el desperdicio.</p>
            </div>
       </footer>
    </div>
  );
};

export default App;
