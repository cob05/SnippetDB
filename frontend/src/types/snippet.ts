export interface Snippet {
    id: number;
    title: string;
    description: string | null;
    code: string;
    language: string;
    tags: string | null;
    created_at: string;
    updated_at: string;
}

export interface SnippetFormData {
    title: string;
    description: string;
    code: string;
    language: string;
    tags: string;
}

export interface SnippetCreateData {
    title: string;
    code: string;
    language: string;
    description?: string;
    tags?: string;
}

export interface SnippetUpdateData {
    title?: string;
    code?: string;
    language?: string;
    description?: string;
    tags?: string;
}

export type Theme = 'light' | 'dark';
