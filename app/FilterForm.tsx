'use client';

export function FilterForm({ currentStatus }: { currentStatus: string }) {
  const handleFilter = (status: string) => {
    if (status === 'all') {
      window.location.href = window.location.origin + '/';
    } else {
      window.location.href = window.location.origin + `/?status=${status}`;
    }
  };

  return (
    <div className="my-4 flex gap-4 items-center">
      <label className="font-medium">Filtrar por status:</label>
      <select 
        value={currentStatus} 
        onChange={(e) => handleFilter(e.target.value)}
        className="border p-2"
      >
        <option value="all">Todas</option>
        <option value="pending">Pendente</option>
        <option value="completed">Concluída</option>
      </select>
    </div>
  );
}