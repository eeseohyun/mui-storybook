import { createTheme } from '@mui/material/styles';
import type {} from '@mui/x-data-grid/themeAugmentation';
export const makeTheme = (mode: 'light' | 'dark' = 'light', compact = false) =>
  createTheme({
    palette: { mode },
    ...(compact
      ? {
          typography: { fontFamily: 'Arial, "Malgun Gothic", sans-serif', fontSize: 12 },
          shape: { borderRadius: 4 },
          components: {
            MuiButton: {
              defaultProps: { size: 'small' },
              styleOverrides: { root: { textTransform: 'none' } },
            },
            MuiTextField: { defaultProps: { size: 'small' } },
            MuiFormControl: { defaultProps: { size: 'small' } },
            MuiTableCell: { styleOverrides: { root: { padding: '5px 8px' } } },
            MuiDataGrid: { defaultProps: { density: 'compact' } },
            MuiIconButton: { defaultProps: { size: 'small' } },
            MuiChip: { defaultProps: { size: 'small' } },
          },
        }
      : {}),
  });
