import { getTasks, createTask, updateTask, deleteTask } from './actions/tasks';
import { TaskStatusButtons } from './TaskStatusButtons';
import { FilterForm } from './FilterForm';

export default async function Home(props: { searchParams: Promise<{ status?: string }> }) {
  const allTasks = await getTasks();
  const searchParams = await props.searchParams;
  const statusFilter = searchParams?.status || 'all';

  const tasks = statusFilter === 'all' 
    ? allTasks 
    : allTasks.filter((task: any) => {
        if (statusFilter === 'completed') {
          return task.completed === true;
        } else if (statusFilter === 'pending') {
          return task.completed === false;
        }
        return true;
      });

  async function handleSubmit(formData: FormData) {
    'use server';
    await createTask(formData);
  }

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">📝 Lista de Tarefas</h1>

      <FilterForm currentStatus={statusFilter} />

      <form action={handleSubmit} className="my-4">
        <input
          name="title"
          placeholder="Nova tarefa"
          required
          className="border p-2"
        />
        <textarea 
          name="description" 
          placeholder="Descrição da tarefa" 
          required 
          className="border p-2 mt-2"
        />
        <button
          type="submit"
          className="ml-2 bg-blue-500 text-white p-2 rounded"
        >
          Adicionar
        </button>
      </form>

      <ul className="mt-4">
        {tasks.map((t: {id: number; title: string; description: string; completed: boolean}) => {
          async function handleEdit(formData: FormData) {
            'use server';
            await updateTask(t.id, formData);
          }

          async function handleDelete() {
            'use server';
            await deleteTask(t.id);
          }

          return (
            <li key={t.id} className="border-b py-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold">{t.title}</h3>
                  <p>{t.description}</p>
                  <span className={`text-sm px-2 py-1 rounded ${
                    t.completed === true ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {t.completed === true ? ' Concluída' : ' Pendente'}
                  </span>
                </div>
                
                {!t.completed && (
                  <TaskStatusButtons taskId={t.id} currentStatus={t.completed ? 'completed' : 'pending'} />
                )}
              </div>
              
              {!t.completed && (
                <form action={handleEdit} className="mt-2">
                  <input
                    name="title"
                    defaultValue={t.title}
                    placeholder="Editar título"
                    className="border p-1 text-sm"
                  />
                  <textarea
                    name="description"
                    defaultValue={t.description}
                    placeholder="Editar descrição"
                    className="border p-1 text-sm mt-1"
                  />
                  <button
                    type="submit"
                    className="ml-2 bg-green-500 text-white p-1 rounded text-sm"
                  >
                    Atualizar
                  </button>
                </form>
              )}

              <form action={handleDelete} className="mt-2">
                <button
                  type="submit"
                  className="bg-red-500 text-white p-1 rounded text-sm"
                >
                  Excluir
                </button>
              </form>
            </li>
          );
        })}
      </ul>
    </main>
  );
}