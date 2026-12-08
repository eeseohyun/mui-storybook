import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';
import MailIcon from '@mui/icons-material/Mail';

const meta = {
  title: 'Data Display/Badge',
  component: M.Badge,
  parameters: {
    docs: {
      description: { component: '[Badge 사용 가이드](https://mui.com/material-ui/react-badge/)' },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: () => (
    <M.Badge badgeContent={4} color="primary">
      <MailIcon />
    </M.Badge>
  ),
};
