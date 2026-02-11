'use client';

import { InvestmentEntry } from '@/types';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface InvestmentListProps {
  entries: InvestmentEntry[];
  onDelete: (id: string) => void;
  onEdit: (entry: InvestmentEntry) => void;
}

export default function InvestmentList({ entries, onDelete, onEdit }: InvestmentListProps) {
  if (entries.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
          📋 Histórico de Entradas
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-center py-8">
          Nenhuma entrada cadastrada ainda. Adicione sua primeira entrada acima!
        </p>
      </div>
    );
  }

  // Ordenar por data (mais recente primeiro)
  const sortedEntries = [...entries].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  // Calcular valor mais recente por origem (não somar, pegar o último registro)
  const latestBySource: Record<string, { amount: number; date: string }> = {};
  
  // Percorrer entradas ordenadas por data (mais recente primeiro)
  sortedEntries.forEach(entry => {
    if (!latestBySource[entry.source]) {
      latestBySource[entry.source] = { amount: entry.amount, date: entry.date };
    }
  });

  const totalGeral = Object.values(latestBySource).reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
        📋 Histórico de Entradas
      </h2>

      {/* Resumo por origem */}
      <div className="mb-6 p-4 bg-blue-50 dark:bg-gray-700 rounded-lg">
        <h3 className="font-semibold text-lg mb-3 text-gray-800 dark:text-white">
          💰 Saldo Atual por Origem
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {Object.entries(latestBySource).map(([source, data]) => (
            <div key={source} className="bg-white dark:bg-gray-600 p-3 rounded shadow">
              <p className="text-sm text-gray-600 dark:text-gray-300">{source}</p>
              <p className="text-xl font-bold text-green-600 dark:text-green-400">
                R$ {data.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Atualizado em {format(new Date(data.date), "dd/MM/yyyy", { locale: ptBR })}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-gray-300 dark:border-gray-600">
          <p className="text-sm text-gray-600 dark:text-gray-300">Total Geral</p>
          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            R$ {totalGeral.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
      </div>

      {/* Lista de entradas */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="text-left py-3 px-2 text-gray-700 dark:text-gray-300">Data</th>
              <th className="text-left py-3 px-2 text-gray-700 dark:text-gray-300">Origem</th>
              <th className="text-right py-3 px-2 text-gray-700 dark:text-gray-300">Valor</th>
              <th className="text-center py-3 px-2 text-gray-700 dark:text-gray-300">Ações</th>
            </tr>
          </thead>
          <tbody>
            {sortedEntries.map((entry) => (
              <tr key={entry.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                <td className="py-3 px-2 text-gray-800 dark:text-gray-200">
                  {format(new Date(entry.date), "dd/MM/yyyy", { locale: ptBR })}
                </td>
                <td className="py-3 px-2 text-gray-800 dark:text-gray-200">{entry.source}</td>
                <td className="py-3 px-2 text-right font-semibold text-green-600 dark:text-green-400">
                  R$ {entry.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </td>
                <td className="py-3 px-2 text-center">
                  <div className="flex gap-2 justify-center">
                    <button
                      onClick={() => onEdit(entry)}
                      className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
                    >
                      ✏️ Editar
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm('Deseja realmente excluir esta entrada?')) {
                          onDelete(entry.id);
                        }
                      }}
                      className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 font-medium"
                    >
                      🗑️ Excluir
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
        Total de entradas: {entries.length}
      </p>
    </div>
  );
}
