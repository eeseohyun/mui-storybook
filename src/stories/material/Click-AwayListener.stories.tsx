import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';
import { useState } from 'react';

const meta = { title: 'Utils/Click-Away Listener', component: M.ClickAwayListener } satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: function Example() {
    const [open, setOpen] = useState(false);
    return (
      <M.ClickAwayListener onClickAway={() => setOpen(false)}>
        <M.Box>
          <M.Button onClick={() => setOpen(!open)}>Toggle details</M.Button>
          {open && <M.Typography>Click outside to close.</M.Typography>}
        </M.Box>
      </M.ClickAwayListener>
    );
  },
};
