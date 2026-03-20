import React from 'react';
import { SnippetCard } from './SnippetCard';
import type { Snippet, Theme } from '../types/snippet';

interface SnippetListProps {
    snippets: Snippet[];
    theme: Theme;
    onView: (snippet: Snippet) => void;
    onEdit: (snippet: Snippet) => void;
    onDelete: (snippet: Snippet) => void;
}

export const SnippetList: React.FC<SnippetListProps> = ({
    snippets,
    theme,
    onView,
    onEdit,
    onDelete,
}) => {
    if (snippets.length === 0) {
        return null;
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {snippets.map((snippet) => (
                <SnippetCard
                    key={snippet.id}
                    snippet={snippet}
                    theme={theme}
                    onView={onView}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
};
