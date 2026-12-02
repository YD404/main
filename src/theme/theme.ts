import { createTheme } from '@mui/material/styles';

// 画面フォントは Noto Sans JP（ゴシック体）に統一する
export const MONO_FONT_FAMILY = '"Noto Sans JP", sans-serif';

// プロフィールのテーマカラー (#e2daf8, #b7a2ee, #1e0955) をベースとした配色。
// 一番下の背景色 (background.default) は従来のモノトーン (#121212 / #f5f5f5) を維持する。
export const siteTheme = createTheme({
  cssVariables: {
    colorSchemeSelector: 'data-mui-color-scheme',
  },
  defaultColorScheme: 'dark',
  colorSchemes: {
    dark: {
      palette: {
        primary: {
          main: '#b7a2ee',
          light: '#e2daf8',
          dark: '#8d72d9',
          contrastText: '#1e0955',
        },
        secondary: {
          main: '#e2daf8',
          dark: '#b7a2ee',
          contrastText: '#1e0955',
        },
        background: {
          default: '#121212',
          paper: 'rgba(26, 17, 52, 0.84)',
        },
        text: {
          primary: '#f3effc',
          secondary: '#c4b8e6',
        },
        divider: 'rgba(183, 162, 238, 0.22)',
        action: {
          hover: 'rgba(183, 162, 238, 0.10)',
          selected: 'rgba(183, 162, 238, 0.18)',
        },
      },
    },
    light: {
      palette: {
        primary: {
          main: '#1e0955',
          light: '#b7a2ee',
          dark: '#120438',
          contrastText: '#ffffff',
        },
        secondary: {
          main: '#6d4fc7',
          light: '#b7a2ee',
          dark: '#4e359e',
          contrastText: '#ffffff',
        },
        background: {
          default: '#f5f5f5',
          paper: 'rgba(248, 245, 255, 0.88)',
        },
        text: {
          primary: '#1e0955',
          secondary: '#594a7e',
        },
        divider: 'rgba(30, 9, 85, 0.14)',
        action: {
          hover: 'rgba(183, 162, 238, 0.18)',
          selected: 'rgba(183, 162, 238, 0.28)',
        },
      },
    },
  },
  typography: {
    fontFamily: '"Noto Sans JP", sans-serif',
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiPaper: {
      defaultProps: {
        variant: 'outlined',
      },
      styleOverrides: {
        root: {
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
        },
      },
    },
    MuiAppBar: {
      defaultProps: {
        color: 'default',
        elevation: 0,
      },
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundColor: theme.vars.palette.background.paper,
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: `1px solid ${theme.vars.palette.divider}`,
        }),
      },
    },
    MuiAccordion: {
      defaultProps: {
        disableGutters: true,
        elevation: 0,
      },
      styleOverrides: {
        root: ({ theme }) => ({
          border: `1px solid ${theme.vars.palette.divider}`,
          borderRadius: theme.shape.borderRadius,
          '&::before': { display: 'none' },
        }),
      },
    },
  },
});
