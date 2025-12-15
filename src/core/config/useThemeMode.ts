import { useContext } from 'react';
import { ThemeContext } from './ThemeProvider';

export function useThemeMode() {
  const context = useContext(ThemeContext);
  
  if (context === undefined) {
    throw new Error('useThemeMode must be used within a ThemeProvider');
  }
  
  const { mode, toggleMode, setMode } = context;
  
  return {
    mode,
    toggleMode,
    setMode,
    isDark: mode === 'dark',
    isLight: mode === 'light',
  };
}
