import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';

const meta = { title: 'Utils/No SSR', component: M.NoSsr } satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: function Example() {
    return (
      <M.NoSsr fallback={<span>Preparing preview…</span>}>
        <M.Typography>Rendered on the client</M.Typography>
      </M.NoSsr>
    );
  },
};
