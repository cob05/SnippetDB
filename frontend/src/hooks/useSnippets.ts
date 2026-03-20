import { useState, useCallback } from 'react';
import { snippetApi, isApiError } from '../services/api';
import type { Snippet, SnippetCreateData, SnippetUpdateData } from '../types/snippet';

interface UseSnippetsReturn {
    snippets: Snippet[];
    loading: boolean;
    error: string | null;
    fetchSnippets: (search?: string) => Promise<void>;
    fetchSnippet: (id: number) => Promise<Snippet | null>;
    createSnippet: (data: SnippetCreateData) => Promise<Snippet | null>;
    updateSnippet: (id: number, data: SnippetUpdateData) => Promise<Snippet | null>;
    deleteSnippet: (id: number) => Promise<boolean>;
}

export const useSnippets = (): UseSnippetsReturn => {
    const [snippets, setSnippets] = useState<Snippet[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const fetchSnippets = useCallback(async (search?: string) => {
        setLoading(true);
        setError(null);
        try {
            const data = await snippetApi.getAll(search);
            setSnippets(data);
        } catch (err) {
            if (isApiError(err)) {
                setError(err.response?.data?.error || 'Failed to fetch snippets');
            } else {
                setError('An unexpected error occurred');
            }
        } finally {
            setLoading(false);
        }
    }, []);

    const fetchSnippet = async (id: number): Promise<Snippet | null> => {
        setLoading(true);
        setError(null);
        try {
            const data = await snippetApi.getById(id);
            return data;
        } catch (err) {
            if (isApiError(err)) {
                setError(err.response?.data?.error || 'Failed to fetch snippet');
            } else {
                setError('An unexpected error occurred');
            }
            return null;
        } finally {
            setLoading(false);
        }
    };

    const createSnippet = async (data: SnippetCreateData): Promise<Snippet | null> => {
        setLoading(true);
        setError(null);
        try {
            const newSnippet = await snippetApi.create(data);
            setSnippets((prev) => [...prev, newSnippet]);
            return newSnippet;
        } catch (err) {
            if (isApiError(err)) {
                setError(err.response?.data?.error || 'Failed to create snippet');
            } else {
                setError('An unexpected error occurred');
            }
            return null;
        } finally {
            setLoading(false);
        }
    };

    const updateSnippet = async (id: number, data: SnippetUpdateData): Promise<Snippet | null> => {
        setLoading(true);
        setError(null);
        try {
            const updatedSnippet = await snippetApi.update(id, data);
            setSnippets((prev) =>
                prev.map((snippet) => (snippet.id === id ? updatedSnippet : snippet))
            );
            return updatedSnippet;
        } catch (err) {
            if (isApiError(err)) {
                setError(err.response?.data?.error || 'Failed to update snippet');
            } else {
                setError('An unexpected error occurred');
            }
            return null;
        } finally {
            setLoading(false);
        }
    };

    const deleteSnippet = async (id: number): Promise<boolean> => {
        setLoading(true);
        setError(null);
        try {
            await snippetApi.delete(id);
            setSnippets((prev) => prev.filter((snippet) => snippet.id !== id));
            return true;
        } catch (err) {
            if (isApiError(err)) {
                setError(err.response?.data?.error || 'Failed to delete snippet');
            } else {
                setError('An unexpected error occurred');
            }
            return false;
        } finally {
            setLoading(false);
        }
    };

    return {
        snippets,
        loading,
        error,
        fetchSnippets,
        fetchSnippet,
        createSnippet,
        updateSnippet,
        deleteSnippet,
    };
};
