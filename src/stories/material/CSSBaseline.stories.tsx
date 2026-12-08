import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';

const meta = { title: 'Utils/CSS Baseline', component: M.ScopedCssBaseline } satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: function Example() {
    return (
      <M.ScopedCssBaseline>
        <M.Box sx={{ p: 2 }}>Scoped typography and resets</M.Box>
      </M.ScopedCssBaseline>
    );
  },
};
