import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';
import { useState } from 'react';

const meta = {
  title: 'Navigation/Drawer',
  component: M.Drawer,
  parameters: {
    docs: {
      description: { component: '[Drawer 사용 가이드](https://mui.com/material-ui/react-drawer/)' },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: function Example() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <M.Button onClick={() => setOpen(true)}>Open drawer</M.Button>
        <M.Drawer open={open} onClose={() => setOpen(false)}>
          <M.Box sx={{ width: 240, p: 2 }}>
            <M.Button onClick={() => setOpen(false)}>Close navigation</M.Button>
          </M.Box>
        </M.Drawer>
      </>
    );
  },
};
