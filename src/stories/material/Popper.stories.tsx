import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';
import { useState, useRef } from 'react';

const meta = { title: 'Utils/Popper', component: M.Popper } satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: function Example() {
    const [open, setOpen] = useState(false);
    const anchorRef = useRef<HTMLButtonElement>(null);
    return (
      <>
        <M.Button aria-expanded={open} ref={anchorRef} onClick={() => setOpen(!open)}>
          Toggle popper
        </M.Button>
        <M.Popper open={open} anchorEl={anchorRef.current} placement="bottom-start">
          <M.Paper variant="outlined" sx={{ p: 2 }}>
            Anchored content
          </M.Paper>
        </M.Popper>
      </>
    );
  },
};
