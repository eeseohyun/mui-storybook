import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';

const meta = {
  title: 'Data Display/Typography',
  component: M.Typography,
  parameters: {
    docs: {
      description: {
        component: '[Typography 사용 가이드](https://mui.com/material-ui/react-typography/)',
      },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: () => (
    <M.Stack spacing={1}>
      <M.Typography variant="h4" component="h2">
        Inventory
      </M.Typography>
      <M.Typography color="text.secondary">Review your current stock.</M.Typography>
    </M.Stack>
  ),
};
