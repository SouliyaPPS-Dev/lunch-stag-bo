import { FormControl, InputLabel, Select, FormHelperText } from '@mui/material';
import type { SelectProps } from '@mui/material';
import type { ReactNode } from 'react';

interface CustomSelectProps extends Omit<SelectProps, 'label'> {
  label: string;
  error?: boolean;
  helperText?: string;
  children: ReactNode;
}

export function CustomSelect({
  label,
  error,
  helperText,
  children,
  ...props
}: CustomSelectProps) {
  return (
    <FormControl fullWidth error={error}>
      <InputLabel>{label}</InputLabel>
      <Select label={label} {...props}>
        {children}
      </Select>
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
}
