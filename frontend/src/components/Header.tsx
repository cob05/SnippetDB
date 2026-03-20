import React from 'react';
import { Code2 } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
    onCreateSnippet?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onCreateSnippet }) => {
    return (
        <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <Code2 className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                            SnippetDB
                        </h1>
                    </div>
                    <div className="flex items-center space-x-4">
                        {onCreateSnippet && (
                            <button
                                onClick={onCreateSnippet}
                                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
                            >
                                New Snippet
                            </button>
                        )}
                        <ThemeToggle />
                    </div>
                </div>
            </div>
        </header>
    );
};
