import type { Preview } from '@storybook/react-vite';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { koKR } from '@mui/x-date-pickers/locales';
import { makeTheme } from '../src/theme';
import 'dayjs/locale/ko';
import '../src/catalog.css';

const light = makeTheme('light');
const dark = makeTheme('dark');
const compactLight = makeTheme('light', true);
const compactDark = makeTheme('dark', true);

const preview: Preview = {
  globalTypes: {
    density: {
      description: '화면 밀도',
      toolbar: { title: 'Density', icon: 'grid', items: ['default', 'compact'], dynamicTitle: true },
    },
    mode: {
      description: '색상 모드',
      toolbar: { title: 'Theme', icon: 'paintbrush', items: ['light', 'dark'], dynamicTitle: true },
    },
  },
  initialGlobals: { density: 'default', mode: 'light' },
  decorators: [
    (Story, context) => {
      const isDark = context.globals.mode === 'dark';
      const isCompact = context.globals.density === 'compact';
      const theme = isCompact ? (isDark ? compactDark : compactLight) : isDark ? dark : light;
      return (
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <LocalizationProvider
            dateAdapter={AdapterDayjs}
            adapterLocale="ko"
            localeText={koKR.components.MuiLocalizationProvider.defaultProps.localeText}
          >
            <div className="catalog-canvas">
              <Story />
            </div>
          </LocalizationProvider>
        </ThemeProvider>
      );
    },
  ],
  parameters: {
    layout: 'fullscreen',
    controls: { expanded: true, exclude: /^on/ },
    a11y: { test: 'todo' },
    docs: { codePanel: true },
    options: {
      storySort: {
        method: 'alphabetical',
        order: [
          'Overview',
          'MUI X',
          [
            'Data Grid',
            [
              'Docs',
              'Community / Pro / Premium',
              'Basic',
              'Sorting And Filtering',
              'Controlled Models',
              'Editable Grouped Headers',
              'Server Pagination',
              'Custom Toolbar',
              'Empty State',
              'Loading State',
              'Load Error',
              'Virtualization',
            ],
          ],
          'Inputs',
          'Data Display',
          'Feedback',
          'Surfaces',
          'Navigation',
          'Layout',
          'Utils',
          'Lab',
        ],
      },
    },
  },
  tags: ['autodocs'],
};

export default preview;
