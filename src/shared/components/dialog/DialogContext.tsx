import { createContext, useState, useCallback } from 'react';
import type { ReactNode } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  DialogContentText,
} from '@mui/material';

interface DialogConfig {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void | Promise<void>;
  onCancel?: () => void;
}

interface DialogContextType {
  showDialog: (config: DialogConfig) => void;
  closeDialog: () => void;
}

export const DialogContext = createContext<DialogContextType | undefined>(undefined);

export function DialogProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [config, setConfig] = useState<DialogConfig>({
    title: '',
    message: '',
    confirmText: 'Confirm',
    cancelText: 'Cancel',
  });

  const showDialog = useCallback((dialogConfig: DialogConfig) => {
    setConfig({
      confirmText: 'Confirm',
      cancelText: 'Cancel',
      ...dialogConfig,
    });
    setOpen(true);
  }, []);

  const closeDialog = useCallback(() => {
    setOpen(false);
  }, []);

  const handleConfirm = async () => {
    if (config.onConfirm) {
      await config.onConfirm();
    }
    closeDialog();
  };

  const handleCancel = () => {
    if (config.onCancel) {
      config.onCancel();
    }
    closeDialog();
  };

  return (
    <DialogContext.Provider value={{ showDialog, closeDialog }}>
      {children}
      <Dialog
        open={open}
        onClose={handleCancel}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>{config.title}</DialogTitle>
        <DialogContent>
          <DialogContentText>{config.message}</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCancel} color="inherit">
            {config.cancelText}
          </Button>
          <Button onClick={handleConfirm} variant="contained" autoFocus>
            {config.confirmText}
          </Button>
        </DialogActions>
      </Dialog>
    </DialogContext.Provider>
  );
}
