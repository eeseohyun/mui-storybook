import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';
import { useState } from 'react';

const meta = { title: 'Utils/Transitions', component: M.Collapse } satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: function Example() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <M.Button aria-expanded={open} onClick={() => setOpen(!open)}>
          Toggle content
        </M.Button>
        <M.Collapse in={open}>
          <M.Paper variant="outlined" sx={{ p: 2 }}>
            Animated content
          </M.Paper>
        </M.Collapse>
      </>
    );
  },
};
