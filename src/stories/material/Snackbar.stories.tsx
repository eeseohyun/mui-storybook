import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';
import { useState } from 'react';

const meta = {
  title: 'Feedback/Snackbar',
  component: M.Snackbar,
  parameters: {
    docs: {
      description: { component: '[Snackbar 사용 가이드](https://mui.com/material-ui/react-snackbar/)' },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: function Example() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <M.Button onClick={() => setOpen(true)}>Show notification</M.Button>
        <M.Snackbar
          open={open}
          autoHideDuration={4000}
          onClose={() => setOpen(false)}
          message="Changes saved"
          action={
            <M.Button color="inherit" onClick={() => setOpen(false)}>
              Dismiss
            </M.Button>
          }
        />
      </>
    );
  },
};
