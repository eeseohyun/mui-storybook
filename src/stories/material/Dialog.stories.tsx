import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';
import { useState } from 'react';

const meta = {
  title: 'Feedback/Dialog',
  component: M.Dialog,
  parameters: {
    docs: {
      description: { component: '[Dialog 사용 가이드](https://mui.com/material-ui/react-dialog/)' },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: function Example() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <M.Button onClick={() => setOpen(true)}>Open dialog</M.Button>
        <M.Dialog open={open} onClose={() => setOpen(false)} aria-labelledby="dialog-title">
          <M.DialogTitle id="dialog-title">Archive this item?</M.DialogTitle>
          <M.DialogActions>
            <M.Button onClick={() => setOpen(false)}>Close</M.Button>
          </M.DialogActions>
        </M.Dialog>
      </>
    );
  },
};
