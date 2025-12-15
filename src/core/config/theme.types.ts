import type { ThemeOptions } from '@mui/material/styles';
import type { ReactNode } from 'react';

type Color = 'inherit' | 'primary' | 'secondary';

export interface Layout {
  name: string;
  component: ReactNode;
}

export interface ThemeSetting {
  mode: {
    dark: ThemeOptions;
    light: ThemeOptions;
  };
  layout: Array<Layout>;
  banner: {
    position: 'toolbar' | 'sidebar';
  };
  sidebar: {
    drawerWidth: number;
    color: Color;
    header: {
      elevation: number;
      color?: Color;
    };
  };
  toolbar: {
    color: Color;
    textColor: Color;
  };
}
