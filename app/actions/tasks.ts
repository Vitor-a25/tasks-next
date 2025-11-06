'use server';

import API from '@/lib/API';
import { revalidatePath } from 'next/cache';

export async function getTasks() {
    try {
        const { data } = await API.get('/tasks');
        return data;
    } catch (error){
        console.error('Error fetching tasks:', error);
        return [];
    }
}



export async function createTask(formData: FormData) {
    try {
        const title = formData.get('title');
        const description = formData.get('description');
        const { data } = await API.post('/tasks', {
            title, 
            description, 
            completed: false  // Mude para completed em vez de status
        })
        revalidatePath('/');
        return { success: true, task: data };
    } catch (error){
        console.error('Error creating task:', error);
        return [];
    }
}


    
    
export async function updateTask(id: number, formData: FormData) {
    try {
        const title = formData.get('title');
        const description = formData.get('description');
        const { data } = await API.put(`/tasks/${id}`, {title, description})
        revalidatePath('/');
        return { success: true, task: data };
    } catch (error){
        console.error('Error updating task:', error);
        return [];
    }
}

    
    export async function getTaskById(id: number) {
        try {
            const { data } = await API.get(`/tasks/${id}`);
            return data;
        } catch (error){
            console.error('Error fetching task:', error);
            return null;
        }
    }

    export async function deleteTask(id: number) {
        try {
            await API.delete(`/tasks/${id}`);
            revalidatePath('/');
            return { success: true };
        } catch (error){
            console.error('Error deleting task:', error);
            return { success: false };
        }
    }
    

    
    export async function updateTaskStatus(id: number, status: string) {
        try {
            console.log('📢 updateTaskStatus chamada - ID:', id, 'Status:', status);
            
            // Use 'completed' em vez de 'status'
            const { data } = await API.patch(`/tasks/${id}`, { 
                completed: status === 'completed' 
            });
            
            console.log('✅ Status atualizado com sucesso:', data);
            revalidatePath('/');
            return { success: true, task: data };
        } catch (error){
            console.error('❌ Error updating task status:', error);
            return { success: false };
        }
    }


    