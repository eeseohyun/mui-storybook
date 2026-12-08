import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';

const meta = {
  title: 'Layout/Box',
  component: M.Box,
  parameters: {
    docs: { description: { component: '[Box 사용 가이드](https://mui.com/material-ui/react-box/)' } },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: () => (
    <M.Box sx={{ p: 2, border: 1, borderColor: 'divider', borderRadius: 2 }}>
      Box with theme spacing
    </M.Box>
  ),
};
