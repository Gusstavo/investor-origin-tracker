'use client';

import { useState, useEffect } from 'react';
import { InvestmentEntry, InvestmentData } from '@/types';
import InvestmentForm from '@/components/InvestmentForm';
import InvestmentList from '@/components/InvestmentList';
import InvestmentChart from '@/components/InvestmentChart';
import DataManager from '@/components/DataManager';
import GoalTracker from '@/components/GoalTracker';

export default function Home() {
  const [entries, setEntries] = useState<InvestmentEntry[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [editingEntry, setEditingEntry] = useState<InvestmentEntry | null>(null);
  const [goal, setGoal] = useState<number | undefined>(undefined);

  // Carregar dados do localStorage ao iniciar
  useEffect(() => {
    const savedData = localStorage.getItem('investmentData');
    if (savedData) {
      try {
        const data: InvestmentData = JSON.parse(savedData);
        setEntries(data.entries || []);
        setGoal(data.goal);
      } catch (error) {
        console.error('Erro ao carregar dados:', error);
      }
    }
    setIsLoaded(true);
  }, []);

  // Salvar dados no localStorage quando houver mudanças
  useEffect(() => {
    if (isLoaded) {
      const data: InvestmentData = { entries, goal };
      localStorage.setItem('investmentData', JSON.stringify(data));
    }
  }, [entries, goal, isLoaded]);

  const addEntry = (entry: Omit<InvestmentEntry, 'id' | 'timestamp'>) => {
    const newEntry: InvestmentEntry = {
      ...entry,
      id: Date.now().toString(),
      timestamp: Date.now(),
    };
    setEntries([...entries, newEntry]);
  };

  const updateEntry = (id: string, updatedEntry: Omit<InvestmentEntry, 'id' | 'timestamp'>) => {
    setEntries(entries.map(entry => 
      entry.id === id 
        ? { ...entry, ...updatedEntry }
        : entry
    ));
    setEditingEntry(null);
  };

  const deleteEntry = (id: string) => {
    setEntries(entries.filter(entry => entry.id !== id));
  };

  const startEdit = (entry: InvestmentEntry) => {
    setEditingEntry(entry);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEdit = () => {
    setEditingEntry(null);
  };

  // Extrair lista de origens únicas
  const uniqueSources = Array.from(new Set(entries.map(e => e.source)));

  const importData = (data: InvestmentData) => {
    setEntries(data.entries || []);
    setGoal(data.goal);
  };

  const exportData = (): InvestmentData => {
    return { entries, goal };
  };

  const updateGoal = (newGoal: number | undefined) => {
    setGoal(newGoal);
  };

  const clearAllData = () => {
    if (window.confirm('Tem certeza que deseja limpar todos os dados?')) {
      setEntries([]);
      localStorage.removeItem('investmentData');
    }
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl">Carregando...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen p-4 md:p-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-gray-800 dark:text-white">
            📊 Rastreador de Investimentos
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Acompanhe a evolução dos seus investimentos diariamente
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-1">
            <InvestmentForm 
              onAddEntry={addEntry} 
              onUpdateEntry={updateEntry}
              editingEntry={editingEntry}
              onCancelEdit={cancelEdit}
              existingSources={uniqueSources}
            />
            <DataManager 
              onImport={importData}
              onExport={exportData}
              onClear={clearAllData}
              hasData={entries.length > 0}
            />
          </div>

          <div className="lg:col-span-2">
            <InvestmentChart entries={entries} goal={goal} />
          </div>
        </div>

        <div className="mb-6">
          <GoalTracker 
            entries={entries}
            goal={goal}
            onUpdateGoal={updateGoal}
          />
        </div>

        <div>
          <InvestmentList 
            entries={entries} 
            onDelete={deleteEntry}
            onEdit={startEdit}
          />
        </div>
      </div>
    </main>
  );
}
