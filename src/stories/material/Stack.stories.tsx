import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';

const meta = {
  title: 'Layout/Stack',
  component: M.Stack,
  parameters: {
    docs: {
      description: { component: '[Stack 사용 가이드](https://mui.com/material-ui/react-stack/)' },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: () => (
    <M.Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
      <M.Button variant="contained">Save</M.Button>
      <M.Button variant="outlined">Cancel</M.Button>
    </M.Stack>
  ),
};
