'use client';

import { updateTaskStatus } from './actions/tasks';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export function TaskStatusButtons({ taskId, currentStatus }: { taskId: number; currentStatus: string }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  async function handleStatusUpdate(newStatus: string) {
    setIsLoading(true);
    try {
      await updateTaskStatus(taskId, newStatus);
      router.refresh();
    } catch (error) {
      console.error('Erro ao atualizar status:', error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex gap-2">
      {currentStatus !== 'completed' && (
        <button
          onClick={() => handleStatusUpdate('completed')}
          disabled={isLoading}
          className="bg-green-500 text-white p-1 rounded text-sm"
        >
          {isLoading ? '...' : 'Marcar como Concluída'}
        </button>
      )}
    </div>
  );
}