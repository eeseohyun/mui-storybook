import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';
import { useState } from 'react';

const meta = { title: 'Utils/Modal', component: M.Modal } satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: function Example() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <M.Button onClick={() => setOpen(true)}>Open modal</M.Button>
        <M.Modal open={open} onClose={() => setOpen(false)} aria-labelledby="modal-title">
          <M.Paper
            sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              p: 3,
            }}
          >
            <M.Typography id="modal-title">Modal content</M.Typography>
            <M.Button onClick={() => setOpen(false)}>Close</M.Button>
          </M.Paper>
        </M.Modal>
      </>
    );
  },
};
