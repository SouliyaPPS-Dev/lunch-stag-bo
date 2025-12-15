import { createTheme, type ThemeOptions } from '@mui/material/styles';
import type { ThemeSetting } from './theme.types';

const darkModeTheme: ThemeOptions = {
  palette: {
    mode: 'dark' as const,
    primary: {
      main: '#1CE9B6',
      light: '#42a5f5',
      dark: '#1976D2',
      contrastText: '#000000',
    },
    secondary: {
      main: '#ffffff',
      contrastText: '#fff',
    },
    error: {
      main: '#d32f2f',
      light: '#ff6659',
      dark: '#9a0007',
      contrastText: '#ffffff',
    },
    warning: {
      main: '#ed6c02',
      light: '#ff9c3f',
      dark: '#b33d00',
      contrastText: '#ffffff',
    },
    info: {
      main: '#1976D2',
      light: '#42a5f5',
      dark: '#1565c0',
      contrastText: '#ffffff',
    },
    success: {
      main: '#2e7d32',
      light: '#60ad5e',
      dark: '#005005',
      contrastText: '#ffffff',
    },
    background: {
      default: '#0E1828',
      paper: '#081D3A',
    },
    text: {
      primary: '#1CE9B6',
      secondary: '#FFFFFF',
      disabled: '#B3B3B3',
    },
    common: {
      black: '#000000',
      white: '#ffffff',
    },
  },
  typography: {
    fontFamily: [
      'Noto Sans Lao',
      'Roboto',
      'Helvetica',
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
    h1: {
      fontSize: '2.5rem',
      fontWeight: 500,
      lineHeight: 1.2,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 500,
      lineHeight: 1.3,
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 500,
      lineHeight: 1.4,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 500,
      lineHeight: 1.4,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 500,
      lineHeight: 1.5,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 500,
      lineHeight: 1.6,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.5,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.43,
    },
    button: {
      textTransform: 'none',
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 0,
  },
  components: {
    MuiTypography: {
      styleOverrides: {
        root: {
          fontFamily: 'Noto Sans Lao',
          color: '#FFFFFF',
          '&.MuiTypography-inherit': {
            color: '#B3B3B3',
          },
        },
      },
    },
    MuiTable: {
      styleOverrides: {
        root: {
          fontFamily: 'Noto Sans Lao',
          tableLayout: 'auto',
          minWidth: 'max-content',
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          fontFamily: 'Noto Sans Lao',
          fontWeight: 'bold',
        },
        root: {
          fontFamily: 'Noto Sans Lao',
          color: 'white',
          'a': { color: '#1CE9B6' },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          fontFamily: 'Noto Sans Lao',
          transition: '0.5s',
        },
        containedPrimary: {
          '&.MuiButton-contained': {
            backgroundColor: '#1CE9B6',
            color: '#000',
          },
          '&.MuiButton-contained:hover': {
            backgroundColor: 'transparent',
            color: '#1CE9B6',
            outline: '1px solid #1CE9B6',
          },
          '&.MuiButton-contained.Mui-disabled': {
            backgroundColor: '#B3B3B3',
            color: '#494848',
          },
        },
        outlinedSecondary: {
          '&.MuiButton-outlined': {
            backgroundColor: 'transparent',
            color: '#1CE9B6',
            outline: '1px solid #1CE9B6',
            border: 'none',
          },
          '&.MuiButton-outlined:hover': {
            backgroundColor: '#1CE9B6',
            color: '#000',
          },
        },
        containedError: {
          '&.MuiButton-contained': {
            backgroundColor: '#f44336',
          },
        },
        containedInfo: {
          '&.MuiButton-contained': {
            backgroundColor: '#1976D2',
            color: '#fff',
          },
        },
        containedWarning: {
          '&.MuiButton-contained': {
            backgroundColor: '#ff9800',
          },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontFamily: 'Noto Sans Lao',
        },
      },
    },
    MuiInputBase: {
      styleOverrides: {
        root: {
          color: '#FFF',
          '& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button': {
            display: 'none',
          },
          '& input[type=number]': {
            MozAppearance: 'textfield',
          },
        },
      },
    },
    MuiInputAdornment: {
      styleOverrides: {
        root: {
          '& .MuiButtonBase-root': {
            color: '#1CE9B6',
          },
        },
      },
    },
    MuiFormControl: {
      styleOverrides: {
        root: {
          '& .navbar-category-select>.MuiSvgIcon-root': {
            color: '#1CE9B6',
            left: 20,
          },
        },
      },
    },
    MuiListItemSecondaryAction: {
      styleOverrides: {
        root: {
          fontFamily: 'Noto Sans Lao',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontFamily: 'Noto Sans Lao',
        },
        colorSecondary: {
          '&.MuiChip-colorWarning': {
            backgroundColor: '#ff9800',
          },
        },
      },
    },
    MuiSwitch: {
      styleOverrides: {
        root: {
          '& .MuiSwitch-track': {
            opacity: 1,
            backgroundColor: '#aab4be',
            borderRadius: 20 / 2,
          },
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
        size: 'medium',
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#0E1828',
          backgroundImage: 'none',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          opacity: 1,
          backgroundColor: '#081D3A',
          borderRadius: 0,
          backgroundImage: 'none',
          color: '#fff',
        },
      },
    },
    MuiToolbar: {
      styleOverrides: {
        root: {
          backgroundColor: '#0E1828',
          borderRadius: 0,
        },
      },
    },
  },
};

const lightModeTheme: ThemeOptions = {
  palette: {
    mode: 'light' as const,
    primary: {
      main: '#1CE9B6',
      light: '#42a5f5',
      dark: '#1976D2',
      contrastText: '#000000',
    },
    secondary: {
      main: '#1976D2',
      contrastText: '#fff',
    },
    error: {
      main: '#d32f2f',
      light: '#ff6659',
      dark: '#9a0007',
      contrastText: '#ffffff',
    },
    warning: {
      main: '#ed6c02',
      light: '#ff9c3f',
      dark: '#b33d00',
      contrastText: '#ffffff',
    },
    info: {
      main: '#1976D2',
      light: '#42a5f5',
      dark: '#1565c0',
      contrastText: '#ffffff',
    },
    success: {
      main: '#2e7d32',
      light: '#60ad5e',
      dark: '#005005',
      contrastText: '#ffffff',
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
    text: {
      primary: 'rgba(0, 0, 0, 0.87)',
      secondary: 'rgba(0, 0, 0, 0.6)',
      disabled: 'rgba(0, 0, 0, 0.38)',
    },
  },
  typography: {
    fontFamily: [
      'Noto Sans Lao',
      'Roboto',
      'Helvetica',
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
    h1: {
      fontSize: '2.5rem',
      fontWeight: 500,
      lineHeight: 1.2,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 500,
      lineHeight: 1.3,
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 500,
      lineHeight: 1.4,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 500,
      lineHeight: 1.4,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 500,
      lineHeight: 1.5,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 500,
      lineHeight: 1.6,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.5,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.43,
    },
    button: {
      textTransform: 'none',
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 0,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          fontFamily: 'Noto Sans Lao',
          transition: '0.5s',
        },
        containedPrimary: {
          '&.MuiButton-contained': {
            backgroundColor: '#1CE9B6',
            color: '#000',
          },
          '&.MuiButton-contained:hover': {
            backgroundColor: 'transparent',
            color: '#1CE9B6',
            outline: '1px solid #1CE9B6',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
  },
};

export const theme = createTheme(darkModeTheme);

export const createAppTheme = (mode: 'light' | 'dark') => {
  return createTheme(mode === 'dark' ? darkModeTheme : lightModeTheme);
};

export const themeSettings: ThemeSetting = {
  mode: {
    dark: darkModeTheme,
    light: lightModeTheme,
  },
  layout: [],
  banner: {
    position: 'toolbar',
  },
  sidebar: {
    drawerWidth: 300,
    color: 'primary',
    header: {
      elevation: 0,
      color: 'secondary',
    },
  },
  toolbar: {
    color: 'primary',
    textColor: 'primary',
  },
};
