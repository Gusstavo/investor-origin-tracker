'use client';

import { useState, useEffect } from 'react';
import { InvestmentEntry } from '@/types';

interface InvestmentFormProps {
  onAddEntry: (entry: { date: string; amount: number; source: string }) => void;
  onUpdateEntry?: (id: string, entry: { date: string; amount: number; source: string }) => void;
  editingEntry?: InvestmentEntry | null;
  onCancelEdit?: () => void;
  existingSources?: string[];
}

export default function InvestmentForm({ 
  onAddEntry, 
  onUpdateEntry, 
  editingEntry, 
  onCancelEdit,
  existingSources = []
}: InvestmentFormProps) {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [amount, setAmount] = useState('');
  const [source, setSource] = useState('');

  // Preencher o formulário quando estiver editando
  useEffect(() => {
    if (editingEntry) {
      setDate(editingEntry.date);
      setAmount(editingEntry.amount.toString());
      setSource(editingEntry.source);
    }
  }, [editingEntry]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!amount || !source) {
      alert('Por favor, preencha todos os campos');
      return;
    }

    const amountNumber = parseFloat(amount);
    if (isNaN(amountNumber) || amountNumber <= 0) {
      alert('Por favor, insira um valor válido');
      return;
    }

    const entryData = {
      date,
      amount: amountNumber,
      source: source.trim(),
    };

    if (editingEntry && onUpdateEntry) {
      // Modo de edição
      onUpdateEntry(editingEntry.id, entryData);
      alert('Entrada atualizada com sucesso!');
      // Limpar formulário
      setDate(new Date().toISOString().split('T')[0]);
      setAmount('');
      setSource('');
    } else {
      // Modo de adição
      onAddEntry(entryData);
      // Limpar apenas o valor, manter a data e origem para facilitar múltiplas entradas
      setAmount('');
      alert('Entrada adicionada com sucesso!');
    }
  };

  const handleCancel = () => {
    if (onCancelEdit) {
      onCancelEdit();
      setDate(new Date().toISOString().split('T')[0]);
      setAmount('');
      setSource('');
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
        {editingEntry ? '✏️ Editar Entrada' : '➕ Nova Entrada'}
      </h2>
      {editingEntry && (
        <div className="mb-4 p-3 bg-yellow-100 dark:bg-yellow-900 rounded-md">
          <p className="text-sm text-yellow-800 dark:text-yellow-200">
            ⚠️ Você está editando uma entrada existente
          </p>
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Data
          </label>
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            required
          />
        </div>

        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Valor (R$)
          </label>
          <input
            type="number"
            id="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Ex: 1000.00"
            step="0.01"
            min="0"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            required
          />
        </div>

        <div>
          <label htmlFor="source" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Origem / Instituição
          </label>
          <input
            type="text"
            id="source"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            placeholder="Ex: Nubank, Rico, Tesouro Direto"
            list="sources-list"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            required
          />
          <datalist id="sources-list">
            {existingSources.map((src) => (
              <option key={src} value={src} />
            ))}
          </datalist>
          {existingSources.length > 0 && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              💡 Digite para ver sugestões de origens já cadastradas
            </p>
          )}
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition duration-200"
          >
            {editingEntry ? '💾 Salvar Alterações' : '➕ Adicionar Entrada'}
          </button>
          {editingEntry && (
            <button
              type="button"
              onClick={handleCancel}
              className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-4 rounded-md transition duration-200"
            >
              ❌ Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
