import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box, InitColorSchemeScript } from '@mui/material';
import { renderToStaticMarkup } from 'react-dom/server';

const meta = {
  title: 'Utils/Init Color Scheme Script',
  component: InitColorSchemeScript,
  parameters: {
    docs: {
      description: {
        component: '미리보기 문서는 본문을 그리기 전에 시스템 설정에 따라 색상 모드를 선택합니다.',
      },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: () => {
    const script = renderToStaticMarkup(<InitColorSchemeScript attribute="data" />);
    return (
      <Box
        component="iframe"
        title="System color scheme preview"
        srcDoc={`<!doctype html><html lang="en"><head>
          <style>
            html[data-dark] { color-scheme: dark; }
            html[data-light] { color-scheme: light; }
            body { font: 16px system-ui; margin: 16px; }
          </style>
          </head><body>${script}<p>System color scheme</p></body></html>`}
        sx={{ width: '100%', height: 78, border: 1, borderColor: 'divider', borderRadius: 1 }}
      />
    );
  },
};
