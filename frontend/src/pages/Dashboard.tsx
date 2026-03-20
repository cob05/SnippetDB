import React, { useEffect, useState, useMemo } from 'react';
import { Header } from '../components/Header';
import { SnippetList } from '../components/SnippetList';
import { SnippetModal } from '../components/SnippetModal';
import { EditorModal } from '../components/EditorModal';
import { SearchBar } from '../components/SearchBar';
import { FilterDropdown } from '../components/FilterDropdown';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { EmptyState } from '../components/EmptyState';
import { useSnippets } from '../hooks/useSnippets';
import { useTheme } from '../hooks/useTheme';
import type { Snippet, SnippetFormData } from '../types/snippet';

export const Dashboard: React.FC = () => {
    const { theme } = useTheme();
    const {
        snippets,
        loading,
        error,
        fetchSnippets,
        createSnippet,
        updateSnippet,
        deleteSnippet,
    } = useSnippets();

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedSnippet, setSelectedSnippet] = useState<Snippet | null>(null);
    const [editingSnippet, setEditingSnippet] = useState<Snippet | null>(null);
    const [isEditorOpen, setIsEditorOpen] = useState(false);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [languageFilter, setLanguageFilter] = useState<string | null>(null);
    const [tagFilter, setTagFilter] = useState<string | null>(null);

    useEffect(() => {
        fetchSnippets(searchQuery);
    }, [fetchSnippets, searchQuery]);

    // Extract unique languages and tags
    const { languages, tags } = useMemo(() => {
        const langSet = new Set<string>();
        const tagSet = new Set<string>();

        snippets.forEach((snippet) => {
            langSet.add(snippet.language);
            if (snippet.tags) {
                snippet.tags.split(',').forEach((tag) => tagSet.add(tag.trim()));
            }
        });

        return {
            languages: Array.from(langSet).sort(),
            tags: Array.from(tagSet).sort(),
        };
    }, [snippets]);

    // Filter snippets by language and tag
    const filteredSnippets = useMemo(() => {
        return snippets.filter((snippet) => {
            if (languageFilter && snippet.language !== languageFilter) {
                return false;
            }
            if (tagFilter && snippet.tags) {
                const snippetTags = snippet.tags.split(',').map((t) => t.trim());
                if (!snippetTags.includes(tagFilter)) {
                    return false;
                }
            }
            return true;
        });
    }, [snippets, languageFilter, tagFilter]);

    const handleCreateSnippet = () => {
        setEditingSnippet(null);
        setIsEditorOpen(true);
    };

    const handleViewSnippet = (snippet: Snippet) => {
        setSelectedSnippet(snippet);
        setIsViewModalOpen(true);
    };

    const handleEditSnippet = (snippet: Snippet) => {
        setEditingSnippet(snippet);
        setIsEditorOpen(true);
    };

    const handleDeleteSnippet = async (snippet: Snippet) => {
        await deleteSnippet(snippet.id);
        if (selectedSnippet?.id === snippet.id) {
            setIsViewModalOpen(false);
            setSelectedSnippet(null);
        }
    };

    const handleSaveSnippet = async (data: SnippetFormData) => {
        if (editingSnippet) {
            await updateSnippet(editingSnippet.id, data);
        } else {
            await createSnippet(data);
        }
    };

    const handleSearch = (value: string) => {
        setSearchQuery(value);
        // Clear filters when searching
        setLanguageFilter(null);
        setTagFilter(null);
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <Header onCreateSnippet={handleCreateSnippet} />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-8">
                    <div className="flex flex-col md:flex-row gap-4 mb-6">
                        <div className="flex-1">
                            <SearchBar
                                value={searchQuery}
                                onChange={handleSearch}
                                placeholder="Search snippets by title or description..."
                            />
                        </div>
                        <div className="flex gap-3">
                            <FilterDropdown
                                type="language"
                                options={languages}
                                selected={languageFilter}
                                onSelect={setLanguageFilter}
                                label="Language"
                            />
                            <FilterDropdown
                                type="tag"
                                options={tags}
                                selected={tagFilter}
                                onSelect={setTagFilter}
                                label="Tag"
                            />
                        </div>
                    </div>

                    {error && (
                        <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                            <p className="text-red-600 dark:text-red-400">{error}</p>
                        </div>
                    )}
                </div>

                {loading ? (
                    <div className="flex items-center justify-center py-16">
                        <LoadingSpinner size="lg" />
                    </div>
                ) : filteredSnippets.length === 0 ? (
                    <EmptyState
                        title={searchQuery || languageFilter || tagFilter ? 'No snippets found' : 'No snippets yet'}
                        message={
                            searchQuery || languageFilter || tagFilter
                                ? 'Try adjusting your search or filters.'
                                : 'Get started by creating your first code snippet.'
                        }
                        action={
                            !searchQuery && !languageFilter && !tagFilter
                                ? { label: 'Create Snippet', onClick: handleCreateSnippet }
                                : undefined
                        }
                    />
                ) : (
                    <SnippetList
                        snippets={filteredSnippets}
                        theme={theme}
                        onView={handleViewSnippet}
                        onEdit={handleEditSnippet}
                        onDelete={handleDeleteSnippet}
                    />
                )}
            </main>

            <SnippetModal
                snippet={selectedSnippet}
                theme={theme}
                isOpen={isViewModalOpen}
                onClose={() => {
                    setIsViewModalOpen(false);
                    setSelectedSnippet(null);
                }}
                onEdit={handleEditSnippet}
                onDelete={handleDeleteSnippet}
            />

            <EditorModal
                snippet={editingSnippet}
                theme={theme}
                isOpen={isEditorOpen}
                onClose={() => {
                    setIsEditorOpen(false);
                    setEditingSnippet(null);
                }}
                onSave={handleSaveSnippet}
            />
        </div>
    );
};
