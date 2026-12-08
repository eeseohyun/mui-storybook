import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';

const meta = {
  title: 'Layout/Container',
  component: M.Container,
  parameters: {
    docs: {
      description: {
        component: '[Container 사용 가이드](https://mui.com/material-ui/react-container/)',
      },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: () => (
    <M.Container maxWidth="sm" sx={{ py: 2, bgcolor: 'action.hover' }}>
      Centered content
    </M.Container>
  ),
};
