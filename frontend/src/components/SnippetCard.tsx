import React, { useState } from 'react';
import { Copy, Check, Edit, Trash2, Calendar } from 'lucide-react';
import { CodeHighlighter } from './CodeHighlighter';
import type { Snippet, Theme } from '../types/snippet';

interface SnippetCardProps {
    snippet: Snippet;
    theme: Theme;
    onView: (snippet: Snippet) => void;
    onEdit: (snippet: Snippet) => void;
    onDelete: (snippet: Snippet) => void;
}

export const SnippetCard: React.FC<SnippetCardProps> = ({
    snippet,
    theme,
    onView,
    onEdit,
    onDelete,
}) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(snippet.code);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy code:', err);
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    const tags = snippet.tags ? snippet.tags.split(',').map((tag) => tag.trim()) : [];

    // Get preview of code (first few lines)
    const codeLines = snippet.code.split('\n');
    const previewLines = codeLines.slice(0, 5);
    const previewCode = previewLines.join('\n');
    const hasMoreLines = codeLines.length > 5;

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden border border-gray-200 dark:border-gray-700">
            <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 truncate flex-1 mr-4">
                        {snippet.title}
                    </h3>
                    <span className="px-2 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded">
                        {snippet.language}
                    </span>
                </div>

                {snippet.description && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                        {snippet.description}
                    </p>
                )}

                <div className="mb-3">
                    <CodeHighlighter
                        code={previewCode}
                        language={snippet.language}
                        theme={theme}
                        showLineNumbers={false}
                        className="text-xs"
                    />
                    {hasMoreLines && (
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 text-center">
                            +{codeLines.length - 5} more lines
                        </p>
                    )}
                </div>

                {tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-3">
                        {tags.slice(0, 3).map((tag, index) => (
                            <span
                                key={index}
                                className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded"
                            >
                                {tag}
                            </span>
                        ))}
                        {tags.length > 3 && (
                            <span className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded">
                                +{tags.length - 3}
                            </span>
                        )}
                    </div>
                )}

                <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-3">
                    <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>Updated {formatDate(snippet.updated_at)}</span>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={() => onView(snippet)}
                        className="flex-1 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        View
                    </button>
                    <button
                        onClick={handleCopy}
                        className="p-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        title="Copy code"
                    >
                        {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                    </button>
                    <button
                        onClick={() => onEdit(snippet)}
                        className="p-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        title="Edit snippet"
                    >
                        <Edit className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => onDelete(snippet)}
                        className="p-2 bg-gray-100 dark:bg-gray-700 hover:bg-red-100 dark:hover:bg-red-900/30 text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500"
                        title="Delete snippet"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
};
