import type { Preview } from '@storybook/react-vite';
import { lazy, Suspense, useState, type ReactNode } from 'react';
import { Button, Stack, Typography } from '@mui/material';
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
const Playground = lazy(() => import('../src/playground/Playground'));

function StoryCanvas({
  children, id, title, mode, compact,
}: {
  children: ReactNode;
  id: string;
  title: string;
  mode: 'light' | 'dark';
  compact: boolean;
}) {
  const [open, setOpen] = useState(false);
  return (
    <Stack spacing={2}>
      <div>
        <Button variant="outlined" size="small" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Playground 닫기' : '코드 편집'}
        </Button>
      </div>
      {open ? (
        <Suspense fallback={<Typography role="status">편집기 불러오는 중…</Typography>}>
          <Playground id={id} title={title} globals={{ mode, compact }} />
        </Suspense>
      ) : children}
    </Stack>
  );
}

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
              {context.viewMode === 'story' && context.title !== 'Overview/Start Here' ? (
                <StoryCanvas key={context.id} id={context.id} title={context.title}
                  mode={isDark ? 'dark' : 'light'} compact={isCompact}>
                  <Story />
                </StoryCanvas>
              ) : <Story />}
            </div>
          </LocalizationProvider>
        </ThemeProvider>
      );
    },
  ],
  parameters: {
    layout: 'fullscreen',
    controls: { expanded: true },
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
