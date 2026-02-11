'use client';

import { useState } from 'react';
import { InvestmentEntry } from '@/types';

interface GoalTrackerProps {
  entries: InvestmentEntry[];
  goal?: number;
  onUpdateGoal: (goal: number | undefined) => void;
}

export default function GoalTracker({ entries, goal, onUpdateGoal }: GoalTrackerProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [goalInput, setGoalInput] = useState(goal?.toString() || '');

  // Calcular patrimônio atual (valor mais recente de cada origem)
  const sortedEntries = [...entries].sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  const latestBySource: Record<string, number> = {};
  sortedEntries.forEach(entry => {
    latestBySource[entry.source] = entry.amount;
  });

  const currentTotal = Object.values(latestBySource).reduce((sum, val) => sum + val, 0);

  const handleSaveGoal = () => {
    const goalValue = parseFloat(goalInput);
    if (isNaN(goalValue) || goalValue <= 0) {
      alert('Por favor, insira um valor válido para a meta');
      return;
    }
    onUpdateGoal(goalValue);
    setIsEditing(false);
    alert('Meta definida com sucesso!');
  };

  const handleRemoveGoal = () => {
    if (window.confirm('Deseja realmente remover a meta?')) {
      onUpdateGoal(undefined);
      setGoalInput('');
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setGoalInput(goal?.toString() || '');
    setIsEditing(false);
  };

  // Calcular progresso
  const progress = goal && goal > 0 ? (currentTotal / goal) * 100 : 0;
  const remaining = goal ? goal - currentTotal : 0;
  const achieved = progress >= 100;

  // Calcular estimativa de meses até a conclusão da meta
  const calculateMonthsToGoal = (): { months: number; monthlyRate: number } | null => {
    if (!goal || achieved || entries.length < 2) {
      return null;
    }

    // Ordenar entradas por data
    const sortedByDate = [...entries].sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    // Calcular patrimônio total em cada data
    const patrimonioByDate: Array<{ date: Date; total: number }> = [];
    const latestValues: Record<string, number> = {};

    // Obter todas as datas únicas
    const uniqueDates = Array.from(new Set(sortedByDate.map(e => e.date))).sort();

    uniqueDates.forEach(dateStr => {
      // Atualizar valores das origens que mudaram nesta data
      sortedByDate
        .filter(entry => entry.date === dateStr)
        .forEach(entry => {
          latestValues[entry.source] = entry.amount;
        });
      
      // Calcular total nesta data
      const total = Object.values(latestValues).reduce((sum, val) => sum + val, 0);
      patrimonioByDate.push({ date: new Date(dateStr), total });
    });

    if (patrimonioByDate.length < 2) {
      return null;
    }

    // Calcular variação total e período total em meses
    const firstRecord = patrimonioByDate[0];
    const lastRecord = patrimonioByDate[patrimonioByDate.length - 1];
    
    const totalVariation = lastRecord.total - firstRecord.total;
    
    // Calcular diferença em meses entre primeira e última data
    const firstDate = firstRecord.date;
    const lastDate = lastRecord.date;
    const monthsDiff = (lastDate.getFullYear() - firstDate.getFullYear()) * 12 + 
                      (lastDate.getMonth() - firstDate.getMonth()) +
                      (lastDate.getDate() - firstDate.getDate()) / 30;

    if (monthsDiff <= 0) {
      return null;
    }

    // Calcular taxa de rendimento mensal médio
    const monthlyRate = totalVariation / monthsDiff;

    if (monthlyRate <= 0) {
      return null; // Sem crescimento ou decrescimento
    }

    // Calcular quantos meses faltam para atingir a meta
    const monthsToGoal = remaining / monthlyRate;

    return { months: monthsToGoal, monthlyRate };
  };

  const goalEstimate = calculateMonthsToGoal();

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          🎯 Meta de Patrimônio
        </h2>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
          >
            {goal ? '✏️ Editar' : '➕ Definir Meta'}
          </button>
        )}
      </div>

      {isEditing ? (
        <div className="space-y-4">
          <div>
            <label htmlFor="goal" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Valor da Meta (R$)
            </label>
            <input
              type="number"
              id="goal"
              value={goalInput}
              onChange={(e) => setGoalInput(e.target.value)}
              placeholder="Ex: 100000.00"
              step="0.01"
              min="0"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleSaveGoal}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition duration-200"
            >
              💾 Salvar Meta
            </button>
            <button
              onClick={handleCancel}
              className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-4 rounded-md transition duration-200"
            >
              ❌ Cancelar
            </button>
          </div>
          {goal && (
            <button
              onClick={handleRemoveGoal}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-md transition duration-200"
            >
              🗑️ Remover Meta
            </button>
          )}
        </div>
      ) : goal ? (
        <div>
          {/* Informações da meta */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">
            <div className="bg-blue-50 dark:bg-gray-700 p-4 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-300">Patrimônio Atual</p>
              <p className="text-xl font-bold text-blue-600 dark:text-blue-400">
                R$ {currentTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>
            <div className="bg-purple-50 dark:bg-gray-700 p-4 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-300">Meta</p>
              <p className="text-xl font-bold text-purple-600 dark:text-purple-400">
                R$ {goal.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>
            <div className={`${achieved ? 'bg-green-50 dark:bg-gray-700' : 'bg-orange-50 dark:bg-gray-700'} p-4 rounded-lg`}>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {achieved ? 'Meta Alcançada! 🎉' : 'Falta'}
              </p>
              <p className={`text-xl font-bold ${achieved ? 'text-green-600 dark:text-green-400' : 'text-orange-600 dark:text-orange-400'}`}>
                {achieved ? (
                  `+R$ ${(currentTotal - goal).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                ) : (
                  `R$ ${remaining.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                )}
              </p>
            </div>
            {goalEstimate && (
              <>
                <div className="bg-cyan-50 dark:bg-gray-700 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-300">Rendimento Mensal</p>
                  <p className={`text-xl font-bold ${goalEstimate.monthlyRate >= 0 ? 'text-cyan-600 dark:text-cyan-400' : 'text-red-600 dark:text-red-400'}`}>
                    {goalEstimate.monthlyRate >= 0 ? '+' : ''}R$ {goalEstimate.monthlyRate.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Média calculada
                  </p>
                </div>
                <div className="bg-indigo-50 dark:bg-gray-700 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-300">Estimativa</p>
                  <p className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
                    {goalEstimate.months < 1 
                      ? '< 1 mês' 
                      : `${Math.ceil(goalEstimate.months)} ${Math.ceil(goalEstimate.months) === 1 ? 'mês' : 'meses'}`
                    }
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Para atingir a meta
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Barra de progresso */}
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Progresso
              </span>
              <span className={`text-sm font-bold ${achieved ? 'text-green-600 dark:text-green-400' : 'text-blue-600 dark:text-blue-400'}`}>
                {progress.toFixed(1)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-6 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 flex items-center justify-center text-xs font-semibold text-white ${
                  achieved 
                    ? 'bg-gradient-to-r from-green-500 to-green-600' 
                    : progress >= 75 
                    ? 'bg-gradient-to-r from-blue-500 to-blue-600'
                    : progress >= 50
                    ? 'bg-gradient-to-r from-yellow-500 to-orange-500'
                    : 'bg-gradient-to-r from-orange-500 to-red-500'
                }`}
                style={{ width: `${Math.min(progress, 100)}%`, minWidth: progress > 0 ? '40px' : '0' }}
              >
                {progress > 5 && `${progress.toFixed(0)}%`}
              </div>
            </div>
          </div>

          {/* Informação sobre a estimativa */}
          {!achieved && !goalEstimate && entries.length >= 1 && (
            <div className="mb-4 p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
              <p className="text-sm text-gray-700 dark:text-gray-300">
                💡 <strong>Dica:</strong> Adicione mais registros para ver a estimativa de tempo para alcançar sua meta baseada no seu rendimento mensal médio.
              </p>
            </div>
          )}

          {/* Mensagem motivacional */}
          <div className={`p-4 rounded-lg ${
            achieved 
              ? 'bg-green-100 dark:bg-green-900/30' 
              : progress >= 75
              ? 'bg-blue-100 dark:bg-blue-900/30'
              : progress >= 50
              ? 'bg-yellow-100 dark:bg-yellow-900/30'
              : 'bg-orange-100 dark:bg-orange-900/30'
          }`}>
            <p className={`text-sm ${
              achieved 
                ? 'text-green-800 dark:text-green-300' 
                : progress >= 75
                ? 'text-blue-800 dark:text-blue-300'
                : progress >= 50
                ? 'text-yellow-800 dark:text-yellow-300'
                : 'text-orange-800 dark:text-orange-300'
            }`}>
              {achieved ? (
                '🎉 Parabéns! Você alcançou sua meta! Continue investindo para crescer ainda mais!'
              ) : goalEstimate ? (
                <>
                  {progress >= 75 ? (
                    `🔥 Você está quase lá! Com seu rendimento mensal de R$ ${goalEstimate.monthlyRate.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}, você deve alcançar a meta em aproximadamente ${Math.ceil(goalEstimate.months)} ${Math.ceil(goalEstimate.months) === 1 ? 'mês' : 'meses'}!`
                  ) : progress >= 50 ? (
                    `💪 Metade do caminho concluída! Mantendo o ritmo atual, você alcançará a meta em cerca de ${Math.ceil(goalEstimate.months)} ${Math.ceil(goalEstimate.months) === 1 ? 'mês' : 'meses'}!`
                  ) : progress >= 25 ? (
                    `🚀 Bom progresso! Com base no seu rendimento mensal médio de R$ ${goalEstimate.monthlyRate.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}, você deve atingir a meta em ${Math.ceil(goalEstimate.months)} ${Math.ceil(goalEstimate.months) === 1 ? 'mês' : 'meses'}.`
                  ) : (
                    `👍 Você começou! Continue investindo e, com seu rendimento atual, você pode alcançar a meta em aproximadamente ${Math.ceil(goalEstimate.months)} ${Math.ceil(goalEstimate.months) === 1 ? 'mês' : 'meses'}.`
                  )}
                </>
              ) : (
                <>
                  {progress >= 75 ? (
                    '🔥 Você está quase lá! Continue assim!'
                  ) : progress >= 50 ? (
                    '💪 Metade do caminho concluída! Continue investindo!'
                  ) : progress >= 25 ? (
                    '🚀 Bom progresso! Continue focado na sua meta!'
                  ) : (
                    '👍 Você começou! Continue adicionando suas entradas diariamente.'
                  )}
                </>
              )}
            </p>
          </div>
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            Defina uma meta de patrimônio para acompanhar seu progresso!
          </p>
          <button
            onClick={() => setIsEditing(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-md transition duration-200"
          >
            🎯 Definir Meta Agora
          </button>
        </div>
      )}
    </div>
  );
}
