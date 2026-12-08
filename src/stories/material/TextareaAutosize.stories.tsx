import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';

const meta = { title: 'Utils/Textarea Autosize', component: M.TextareaAutosize } satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: function Example() {
    return (
      <M.TextareaAutosize
        aria-label="Notes"
        minRows={2}
        maxRows={6}
        placeholder="Enter several lines"
        style={{ width: '100%', maxWidth: 400, font: 'inherit' }}
      />
    );
  },
};
