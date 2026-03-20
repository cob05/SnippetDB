import { useThemeContext } from '../contexts/ThemeContext';
import type { Theme } from '../types/snippet';

export const useTheme = (): { theme: Theme; toggleTheme: () => void } => {
    return useThemeContext();
};
