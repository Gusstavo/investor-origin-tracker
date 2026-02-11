'use client';

import { useRef } from 'react';
import { InvestmentData } from '@/types';

interface DataManagerProps {
  onImport: (data: InvestmentData) => void;
  onExport: () => InvestmentData;
  onClear: () => void;
  hasData: boolean;
}

export default function DataManager({ onImport, onExport, onClear, hasData }: DataManagerProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExport = () => {
    const data = onExport();
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `investimentos-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    alert('Dados exportados com sucesso!');
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        if (data.entries && Array.isArray(data.entries)) {
          onImport(data);
          alert('Dados importados com sucesso!');
        } else {
          alert('Formato de arquivo inválido!');
        }
      } catch (error) {
        alert('Erro ao ler o arquivo. Certifique-se de que é um JSON válido.');
      }
    };
    reader.readAsText(file);
    
    // Limpar o input para permitir importar o mesmo arquivo novamente
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
        💾 Gerenciar Dados
      </h2>
      
      <div className="space-y-3">
        <button
          onClick={handleExport}
          disabled={!hasData}
          className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-md transition duration-200"
        >
          📥 Exportar para JSON
        </button>

        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleImport}
            className="hidden"
            id="import-file"
          />
          <label
            htmlFor="import-file"
            className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition duration-200 text-center cursor-pointer"
          >
            📤 Importar de JSON
          </label>
        </div>

        <button
          onClick={onClear}
          disabled={!hasData}
          className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-md transition duration-200"
        >
          🗑️ Limpar Todos os Dados
        </button>
      </div>

      <div className="mt-4 p-3 bg-yellow-50 dark:bg-gray-700 rounded-md">
        <p className="text-sm text-gray-700 dark:text-gray-300">
          💡 <strong>Dica:</strong> Exporte seus dados regularmente para não perder suas informações!
        </p>
      </div>
    </div>
  );
}
