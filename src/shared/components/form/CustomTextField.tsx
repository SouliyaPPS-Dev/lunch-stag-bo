import { TextField } from '@mui/material';
import type { TextFieldProps } from '@mui/material';

export function CustomTextField(props: TextFieldProps) {
  return (
    <TextField
      fullWidth
      variant="outlined"
      {...props}
    />
  );
}
