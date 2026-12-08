import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';

const meta = {
  title: 'Data Display/Divider',
  component: M.Divider,
  parameters: {
    docs: {
      description: { component: '[Divider 사용 가이드](https://mui.com/material-ui/react-divider/)' },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: () => (
    <M.Stack spacing={2} divider={<M.Divider />}>
      <M.Typography>Overview</M.Typography>
      <M.Typography>Details</M.Typography>
    </M.Stack>
  ),
};
