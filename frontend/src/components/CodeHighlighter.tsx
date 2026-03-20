import React from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus, vs } from 'react-syntax-highlighter/dist/esm/styles/prism';
import type { Theme } from '../types/snippet';

interface CodeHighlighterProps {
    code: string;
    language: string;
    theme: Theme;
    className?: string;
    showLineNumbers?: boolean;
    startingLineNumber?: number;
}

export const CodeHighlighter: React.FC<CodeHighlighterProps> = ({
    code,
    language,
    theme,
    className = '',
    showLineNumbers = true,
    startingLineNumber = 1,
}) => {
    const syntaxTheme = theme === 'dark' ? vscDarkPlus : vs;

    // Map common language names to syntax highlighter language names
    const languageMap: Record<string, string> = {
        javascript: 'javascript',
        js: 'javascript',
        typescript: 'typescript',
        ts: 'typescript',
        python: 'python',
        py: 'python',
        java: 'java',
        c: 'c',
        cpp: 'cpp',
        'c++': 'cpp',
        csharp: 'csharp',
        'c#': 'csharp',
        go: 'go',
        golang: 'go',
        rust: 'rust',
        php: 'php',
        ruby: 'ruby',
        swift: 'swift',
        kotlin: 'kotlin',
        scala: 'scala',
        html: 'html',
        css: 'css',
        scss: 'scss',
        sass: 'sass',
        json: 'json',
        xml: 'xml',
        yaml: 'yaml',
        yml: 'yaml',
        sql: 'sql',
        bash: 'bash',
        shell: 'bash',
        sh: 'bash',
        powershell: 'powershell',
        markdown: 'markdown',
        md: 'markdown',
    };

    const mappedLanguage = languageMap[language.toLowerCase()] || language;

    return (
        <div className={`rounded-lg overflow-hidden ${className}`}>
            <SyntaxHighlighter
                language={mappedLanguage}
                style={syntaxTheme}
                showLineNumbers={showLineNumbers}
                startingLineNumber={startingLineNumber}
                customStyle={{
                    margin: 0,
                    borderRadius: '0.5rem',
                    fontSize: '0.875rem',
                }}
                codeTagProps={{
                    style: {
                        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
                    },
                }}
            >
                {code}
            </SyntaxHighlighter>
        </div>
    );
};
