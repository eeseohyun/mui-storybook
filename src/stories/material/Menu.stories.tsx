import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';
import { useState } from 'react';

const meta = {
  title: 'Navigation/Menu',
  component: M.Menu,
  parameters: {
    docs: { description: { component: '[Menu 사용 가이드](https://mui.com/material-ui/react-menu/)' } },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: function Example() {
    const [anchor, setAnchor] = useState<HTMLElement | null>(null);
    return (
      <>
        <M.Button
          aria-haspopup="menu"
          aria-expanded={Boolean(anchor)}
          onClick={(event) => setAnchor(event.currentTarget)}
        >
          Actions
        </M.Button>
        <M.Menu open={Boolean(anchor)} anchorEl={anchor} onClose={() => setAnchor(null)}>
          <M.MenuItem onClick={() => setAnchor(null)}>Edit</M.MenuItem>
          <M.MenuItem onClick={() => setAnchor(null)}>Archive</M.MenuItem>
        </M.Menu>
      </>
    );
  },
};
