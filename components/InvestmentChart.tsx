'use client';

import { useEffect, useRef } from 'react';
import { InvestmentEntry } from '@/types';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface InvestmentChartProps {
  entries: InvestmentEntry[];
  goal?: number;
}

export default function InvestmentChart({ entries, goal }: InvestmentChartProps) {
  if (entries.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
          📈 Gráficos de Evolução
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-center py-8">
          Adicione entradas para visualizar os gráficos de evolução
        </p>
      </div>
    );
  }

  // Ordenar entradas por data
  const sortedEntries = [...entries].sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  // Obter todas as datas únicas
  const allDates = Array.from(new Set(sortedEntries.map(e => e.date))).sort();

  // Para cada data, calcular o patrimônio total considerando o valor mais recente de cada origem
  const accumulatedValues: number[] = [];
  const latestValuesBySource: Record<string, number> = {};

  allDates.forEach(date => {
    // Atualizar os valores das origens que tiveram movimento nesta data
    sortedEntries
      .filter(entry => entry.date === date)
      .forEach(entry => {
        latestValuesBySource[entry.source] = entry.amount;
      });
    
    // Calcular o patrimônio total nesta data (soma dos valores mais recentes de cada origem)
    const totalAtDate = Object.values(latestValuesBySource).reduce((sum, val) => sum + val, 0);
    accumulatedValues.push(totalAtDate);
  });

  // Calcular variação em relação ao último registro
  const currentTotal = accumulatedValues[accumulatedValues.length - 1] || 0;
  const previousTotal = accumulatedValues[accumulatedValues.length - 2] || 0;
  const variation = currentTotal - previousTotal;
  const variationPercent = previousTotal > 0 ? (variation / previousTotal) * 100 : 0;

  // Dados para o gráfico de evolução (linha)
  const lineChartData = {
    labels: allDates.map(date => format(parseISO(date), 'dd/MM', { locale: ptBR })),
    datasets: [
      {
        label: 'Patrimônio Total (R$)',
        data: accumulatedValues,
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4,
      },
      // Adicionar linha da meta se estiver definida
      ...(goal ? [{
        label: 'Meta (R$)',
        data: allDates.map(() => goal),
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0)',
        borderDash: [10, 5],
        borderWidth: 2,
        fill: false,
        tension: 0,
        pointRadius: 0,
      }] : []),
    ],
  };

  // Agrupar por origem para gráfico de barras (valor mais recente de cada origem)
  const latestBySource: Record<string, number> = {};
  
  // Percorrer entradas ordenadas por data (mais antiga para mais recente)
  sortedEntries.forEach(entry => {
    latestBySource[entry.source] = entry.amount; // Sobrescreve com o valor mais recente
  });

  const sources = Object.keys(latestBySource);
  const sourceValues = Object.values(latestBySource);

  // Cores para cada origem
  const colors = [
    'rgba(59, 130, 246, 0.8)',
    'rgba(16, 185, 129, 0.8)',
    'rgba(249, 115, 22, 0.8)',
    'rgba(168, 85, 247, 0.8)',
    'rgba(236, 72, 153, 0.8)',
    'rgba(234, 179, 8, 0.8)',
  ];

  const barChartData = {
    labels: sources,
    datasets: [
      {
        label: 'Saldo Atual por Origem (R$)',
        data: sourceValues,
        backgroundColor: sources.map((_, i) => colors[i % colors.length]),
      },
    ],
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Evolução do Patrimônio Total',
        font: {
          size: 16,
        },
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            label += 'R$ ' + context.parsed.y.toLocaleString('pt-BR', { 
              minimumFractionDigits: 2, 
              maximumFractionDigits: 2 
            });
            return label;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value: any) {
            return 'R$ ' + value.toLocaleString('pt-BR');
          }
        }
      }
    }
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: 'Saldo Atual por Origem',
        font: {
          size: 16,
        },
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            return 'R$ ' + context.parsed.y.toLocaleString('pt-BR', { 
              minimumFractionDigits: 2, 
              maximumFractionDigits: 2 
            });
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value: any) {
            return 'R$ ' + value.toLocaleString('pt-BR');
          }
        }
      }
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
        📈 Gráficos de Evolução
      </h2>

      {/* Estatísticas rápidas */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
        <div className="bg-blue-50 dark:bg-gray-700 p-4 rounded-lg">
          <p className="text-sm text-gray-600 dark:text-gray-300">Total Atual</p>
          <p className="text-xl font-bold text-blue-600 dark:text-blue-400">
            R$ {accumulatedValues[accumulatedValues.length - 1]?.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
        </div>
        <div className={`${variation >= 0 ? 'bg-green-50 dark:bg-gray-700' : 'bg-red-50 dark:bg-gray-700'} p-4 rounded-lg`}>
          <p className="text-sm text-gray-600 dark:text-gray-300">Variação</p>
          <p className={`text-xl font-bold ${variation >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
            {variation >= 0 ? '↗️' : '↘️'} R$ {Math.abs(variation).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
          {allDates.length > 1 && (
            <p className={`text-xs ${variation >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
              {variation >= 0 ? '+' : ''}{variationPercent.toFixed(2)}%
            </p>
          )}
        </div>
        <div className="bg-green-50 dark:bg-gray-700 p-4 rounded-lg">
          <p className="text-sm text-gray-600 dark:text-gray-300">Patrimônio Médio</p>
          <p className="text-xl font-bold text-green-600 dark:text-green-400">
            R$ {(accumulatedValues.reduce((a, b) => a + b, 0) / allDates.length).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
        </div>
        <div className="bg-purple-50 dark:bg-gray-700 p-4 rounded-lg">
          <p className="text-sm text-gray-600 dark:text-gray-300">Entradas</p>
          <p className="text-xl font-bold text-purple-600 dark:text-purple-400">
            {entries.length}
          </p>
        </div>
        <div className="bg-orange-50 dark:bg-gray-700 p-4 rounded-lg">
          <p className="text-sm text-gray-600 dark:text-gray-300">Origens</p>
          <p className="text-xl font-bold text-orange-600 dark:text-orange-400">
            {sources.length}
          </p>
        </div>
      </div>

      {/* Gráfico de linha - Evolução */}
      <div className="mb-8" style={{ height: '400px' }}>
        <Line data={lineChartData} options={lineOptions} />
      </div>

      {/* Gráfico de barras - Por origem */}
      <div style={{ height: '400px' }}>
        <Bar data={barChartData} options={barOptions} />
      </div>
    </div>
  );
}
