import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';
import { useState } from 'react';

const meta = { title: 'Utils/Popover', component: M.Popover } satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: function Example() {
    const [anchor, setAnchor] = useState<HTMLElement | null>(null);
    return (
      <>
        <M.Button aria-expanded={Boolean(anchor)} onClick={(event) => setAnchor(event.currentTarget)}>
          Open popover
        </M.Button>
        <M.Popover
          open={Boolean(anchor)}
          anchorEl={anchor}
          onClose={() => setAnchor(null)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        >
          <M.Typography sx={{ p: 2 }}>Anchored details</M.Typography>
        </M.Popover>
      </>
    );
  },
};
