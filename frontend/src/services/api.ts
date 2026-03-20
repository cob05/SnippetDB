import axios, { AxiosError } from 'axios';
import type { Snippet, SnippetCreateData, SnippetUpdateData } from '../types/snippet';

const api = axios.create({
    baseURL: '/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

export interface ApiError {
    error: string;
}

export const snippetApi = {
    // Get all snippets with optional search
    getAll: async (search?: string): Promise<Snippet[]> => {
        const params = search ? { search } : {};
        const response = await api.get<Snippet[]>('/snippets', { params });
        return response.data;
    },

    // Get a single snippet by ID
    getById: async (id: number): Promise<Snippet> => {
        const response = await api.get<Snippet>(`/snippets/${id}`);
        return response.data;
    },

    // Create a new snippet
    create: async (data: SnippetCreateData): Promise<Snippet> => {
        const response = await api.post<Snippet>('/snippets', data);
        return response.data;
    },

    // Update an existing snippet
    update: async (id: number, data: SnippetUpdateData): Promise<Snippet> => {
        const response = await api.put<Snippet>(`/snippets/${id}`, data);
        return response.data;
    },

    // Delete a snippet
    delete: async (id: number): Promise<{ message: string }> => {
        const response = await api.delete<{ message: string }>(`/snippets/${id}`);
        return response.data;
    },
};

export const isApiError = (error: unknown): error is AxiosError<ApiError> => {
    return axios.isAxiosError(error);
};

export default api;
