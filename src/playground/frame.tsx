import { Component, createElement, type ComponentType, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { koKR } from '@mui/x-date-pickers/locales';
import 'dayjs/locale/ko';
import * as react from 'react';
import * as jsxRuntime from 'react/jsx-runtime';
import * as reactDom from 'react-dom';
import * as reactDomClient from 'react-dom/client';
import * as reactDomServer from 'react-dom/server';
import * as material from '@mui/material';
import * as materialStyles from '@mui/material/styles';
import * as addIcon from '@mui/icons-material/Add';
import * as mailIcon from '@mui/icons-material/Mail';
import * as lab from '@mui/lab';
import * as masonry from '@mui/lab/Masonry';
import * as dataGrid from '@mui/x-data-grid';
import * as gridLocales from '@mui/x-data-grid/locales';
import * as datePickers from '@mui/x-date-pickers';
import * as localizationProvider from '@mui/x-date-pickers/LocalizationProvider';
import * as adapterDayjs from '@mui/x-date-pickers/AdapterDayjs';
import * as pickerLocales from '@mui/x-date-pickers/locales';
import * as barChart from '@mui/x-charts/BarChart';
import * as lineChart from '@mui/x-charts/LineChart';
import * as pieChart from '@mui/x-charts/PieChart';
import * as chat from '@mui/x-chat';
import * as eventCalendar from '@mui/x-scheduler/event-calendar';
import * as schedulerModels from '@mui/x-scheduler/models';
import * as richTreeView from '@mui/x-tree-view/RichTreeView';
import * as baseMenu from '@base-ui/react/menu';
import * as baseMenubar from '@base-ui/react/menubar';
import * as baseNumberField from '@base-ui/react/number-field';
import * as dayjs from 'dayjs';
import type { PlaygroundRun } from './protocol';

const packages = new Map<string, unknown>([
  ['react', react],
  ['react/jsx-runtime', jsxRuntime],
  ['react-dom', reactDom],
  ['react-dom/client', reactDomClient],
  ['react-dom/server', reactDomServer],
  ['@mui/material', material],
  ['@mui/material/styles', materialStyles],
  ['@mui/icons-material/Add', addIcon],
  ['@mui/icons-material/Mail', mailIcon],
  ['@mui/lab', lab],
  ['@mui/lab/Masonry', masonry],
  ['@mui/x-data-grid', dataGrid],
  ['@mui/x-data-grid/locales', gridLocales],
  ['@mui/x-date-pickers', datePickers],
  ['@mui/x-date-pickers/LocalizationProvider', localizationProvider],
  ['@mui/x-date-pickers/AdapterDayjs', adapterDayjs],
  ['@mui/x-date-pickers/locales', pickerLocales],
  ['@mui/x-charts/BarChart', barChart],
  ['@mui/x-charts/LineChart', lineChart],
  ['@mui/x-charts/PieChart', pieChart],
  ['@mui/x-chat', chat],
  ['@mui/x-scheduler/event-calendar', eventCalendar],
  ['@mui/x-scheduler/models', schedulerModels],
  ['@mui/x-tree-view/RichTreeView', richTreeView],
  ['@base-ui/react/menu', baseMenu],
  ['@base-ui/react/menubar', baseMenubar],
  ['@base-ui/react/number-field', baseNumberField],
  ['dayjs', dayjs],
]);

type Args = Record<string, unknown>;
type Decorator = (
  Story: ComponentType,
  context: { args: Args; globals: PlaygroundRun['globals'] },
) => ReactNode;
type Story = {
  args?: Args;
  render?: ComponentType<Args>;
  decorators?: Decorator[];
};
type Meta = Story & { component?: ComponentType<Args> };

function runModule(code: string, requirePackage: (name: string) => unknown): unknown {
  const module = { exports: {} };
  const execute = new Function('module', 'exports', 'require', code);
  execute(module, module.exports, requirePackage);
  return module.exports;
}

function renderExample(run: PlaygroundRun) {
  const loaded = new Map<string, unknown>();
  const requirePackage = (name: string): unknown => {
    if (packages.has(name)) {
      // Keep ESM defaults when the editor compiles an import to CommonJS.
      return { __esModule: true, ...(packages.get(name) as object) };
    }
    if (loaded.has(name)) return loaded.get(name);
    const code = Object.hasOwn(run.modules, name) ? run.modules[name] : undefined;
    if (!code) throw new Error('이 예제에서 사용할 수 없는 import입니다: ' + name);
    const exports = runModule(code, requirePackage);
    loaded.set(name, exports);
    return exports;
  };

  const source = requirePackage('./story') as Record<string, Story> & { default: Meta };
  const themeSource = requirePackage('./theme') as typeof import('../theme');
  const meta = source.default;
  const story = source[run.exportName];
  if (!story) throw new Error('선택한 스토리의 export를 찾을 수 없습니다: ' + run.exportName);
  const Render = story.render ?? meta.render ?? meta.component;
  if (!Render) throw new Error('렌더링할 컴포넌트가 없습니다.');
  const args = { ...meta.args, ...story.args };
  const theme = themeSource.makeTheme(run.globals.mode, run.globals.compact);
  const Example = [...(story.decorators ?? []), ...(meta.decorators ?? [])].reduce<ComponentType>(
    (Inner, decorate) => () => decorate(Inner, { args, globals: run.globals }),
    () => createElement(Render, args),
  );
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <LocalizationProvider
        dateAdapter={AdapterDayjs}
        adapterLocale="ko"
        localeText={koKR.components.MuiLocalizationProvider.defaultProps.localeText}
      >
        <main style={{ padding: 16 }}>
          <Example />
        </main>
      </LocalizationProvider>
    </ThemeProvider>
  );
}

function ErrorMessage({ message }: { message: string }) {
  return (
    <p role="alert" style={{ padding: 16, fontFamily: 'system-ui', whiteSpace: 'pre-wrap' }}>
      {message}
    </p>
  );
}

class ErrorBoundary extends Component<{ children: ReactNode }, { message: string }> {
  state = { message: '' };

  static getDerivedStateFromError(error: unknown) {
    return { message: error instanceof Error ? error.message : String(error) };
  }

  render() {
    return this.state.message ? <ErrorMessage message={this.state.message} /> : this.props.children;
  }
}

const root = createRoot(document.getElementById('root')!);
let revision = 0;
window.addEventListener('message', (event: MessageEvent<PlaygroundRun>) => {
  if (event.source !== window.parent || event.data?.kind !== 'mui-playground-run') return;
  try {
    root.render(<ErrorBoundary key={++revision}>{renderExample(event.data)}</ErrorBoundary>);
  } catch (error) {
    root.render(<ErrorMessage message={error instanceof Error ? error.message : String(error)} />);
  }
});
