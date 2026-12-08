import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';
import { useState, useRef } from 'react';

const meta = { title: 'Utils/Portal', component: M.Portal } satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: function Example() {
    const [open, setOpen] = useState(false);
    const anchorRef = useRef<HTMLDivElement>(null);
    return (
      <>
        <M.FormControlLabel
          control={<M.Switch checked={open} onChange={(_, checked) => setOpen(checked)} />}
          label="Render into target"
        />
        <M.Paper ref={anchorRef} variant="outlined" sx={{ minHeight: 48, p: 1 }} />
        {open && (
          <M.Portal container={() => anchorRef.current}>
            <M.Typography>Content rendered into the target</M.Typography>
          </M.Portal>
        )}
      </>
    );
  },
};
