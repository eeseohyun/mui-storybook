import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';
import { useState } from 'react';

const meta = {
  title: 'Feedback/Backdrop',
  component: M.Backdrop,
  parameters: {
    docs: {
      description: { component: '[Backdrop 사용 가이드](https://mui.com/material-ui/react-backdrop/)' },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: function Example() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <M.Button onClick={() => setOpen(true)}>Show backdrop</M.Button>
        <M.Backdrop open={open} onClick={() => setOpen(false)} sx={{ color: 'white', zIndex: 1300 }}>
          <M.Button color="inherit" onClick={() => setOpen(false)}>
            Close backdrop
          </M.Button>
        </M.Backdrop>
      </>
    );
  },
};
